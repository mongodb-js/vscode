/* eslint-disable no-empty-pattern */
// Connection context menu actions: edit and rename.
import {
  test,
  expect,
  type ElectronApplication,
  type Page,
} from '@playwright/test';
import {
  startMongoDB,
  stopMongoDB,
  launchVSCode,
  waitForExtensionReady,
  connectToMongoDB,
  resetConnections,
  closeAllEditors,
  executeCommand,
  copyExtensionLogs,
  TEST_DATABASE_PORT,
  TEST_DATABASE_URI,
} from './helpers';

let electronApp: ElectronApplication;
let page: Page;

const CONNECTED = /(?<!dis)connected/;

const connectionRow = (name: string | RegExp): ReturnType<Page['locator']> =>
  page
    .getByRole('tree', { name: 'Connections' })
    .getByRole('treeitem', { name, level: 1 })
    .first();

const formFrame = (): ReturnType<Page['frameLocator']> =>
  page.frameLocator('iframe.webview.ready').frameLocator('#active-frame');

async function clickContextMenuEntry(
  row: ReturnType<Page['locator']>,
  entry: string,
): Promise<void> {
  await row.click({ button: 'right' });
  // A mouse click only highlights the entry in this menu; Enter activates it.
  await page.getByRole('menuitem', { name: entry }).hover();
  await page.keyboard.press('Enter');
}

test.beforeAll(async function () {
  await startMongoDB();
  electronApp = await launchVSCode();
  page = await electronApp.firstWindow();
  await waitForExtensionReady(page);
});

test.beforeEach(async function () {
  await resetConnections(page);
});

test.afterEach(async function ({}, testInfo) {
  if (testInfo.status !== testInfo.expectedStatus && page) {
    await page.screenshot({ path: testInfo.outputPath('failure.png') });
  }
});

test.afterAll(async function () {
  copyExtensionLogs();
  await electronApp?.close();
  await stopMongoDB();
});

test('can edit a connection: the form is prefilled and saving reconnects with the new options', async () => {
  const hostPort = `localhost:${TEST_DATABASE_PORT}`;
  await connectToMongoDB(page);
  await expect(connectionRow(hostPort)).toContainText(CONNECTED, {
    timeout: 30_000,
  });

  // Edit opens the form in a new webview; close others so it is the only one.
  await closeAllEditors(page);
  await clickContextMenuEntry(connectionRow(hostPort), 'Edit Connection...');

  // The form opens with the saved connection string.
  const frame = formFrame();
  const connectionString = frame.getByTestId('connectionString');
  await expect(frame.getByTestId('connection-form-modal')).toBeVisible();
  await expect(connectionString).toHaveValue(
    new RegExp(`^mongodb://${hostPort}`),
  );

  // The string is read-only until editing is switched on and confirmed.
  await frame.getByRole('switch', { name: 'Edit Connection String' }).click();
  await frame.getByRole('button', { name: 'Confirm' }).click();
  await expect(
    frame.getByRole('switch', { name: 'Edit Connection String' }),
  ).toHaveAttribute('aria-checked', 'true');

  // Change the options and save.
  await connectionString.fill(
    `mongodb://${hostPort}/?appName=edited-e2e&connectTimeoutMS=12345`,
  );
  await frame.getByRole('button', { name: 'Save & Connect' }).click();
  await expect(frame.getByTestId('connection-form-modal')).toBeHidden({
    timeout: 60_000,
  });

  // Still one connection, and it reconnected.
  await expect(
    page.getByRole('tree', { name: 'Connections' }).getByRole('treeitem', {
      level: 1,
      name: new RegExp(`^localhost:${TEST_DATABASE_PORT}`),
    }),
  ).toHaveCount(1);
  await expect(connectionRow(hostPort)).toContainText(CONNECTED, {
    timeout: 30_000,
  });

  // The server sees the extension connected with the new appName.
  const { MongoClient } = await import('mongodb');
  const client = new MongoClient(TEST_DATABASE_URI);
  try {
    await expect
      .poll(
        async () =>
          (
            await client
              .db('admin')
              .aggregate([
                { $currentOp: { allUsers: true, idleConnections: true } },
                { $match: { appName: 'edited-e2e' } },
              ])
              .toArray()
          ).length,
        { timeout: 30_000 },
      )
      .toBeGreaterThan(0);
  } finally {
    await client.close();
  }

  // The saved connection keeps the new options: editing it again shows them.
  // (The extension hides appName in the form, so check another option.)
  await closeAllEditors(page);
  await clickContextMenuEntry(connectionRow(hostPort), 'Edit Connection...');
  await expect(formFrame().getByTestId('connectionString')).toHaveValue(
    /connectTimeoutMS=12345/,
  );
});

test('can rename a connection: the new name shows in the tree and survives a reload', async () => {
  const newName = 'e2e renamed connection';
  await connectToMongoDB(page);
  // Wait for the tree to settle: a right-click mid-refresh can hit another row.
  await expect(
    page.getByRole('tree', { name: 'Connections' }).getByRole('treeitem', {
      name: /^admin/,
    }),
  ).toBeVisible({ timeout: 30_000 });

  await clickContextMenuEntry(
    connectionRow(`localhost:${TEST_DATABASE_PORT}`),
    'Rename Connection...',
  );
  const quickInput = page.locator('.quick-input-widget input[type="text"]');
  await quickInput.waitFor({ state: 'visible', timeout: 10_000 });
  await quickInput.fill(newName);
  await page.keyboard.press('Enter');

  await expect(connectionRow(newName)).toBeVisible({ timeout: 30_000 });

  // Reload the window: the saved connection keeps its new name.
  const reloaded = page.waitForEvent('domcontentloaded', { timeout: 60_000 });
  await executeCommand(page, 'Developer: Reload Window', {
    waitForClose: false,
  });
  await reloaded;
  await page.waitForSelector('.monaco-workbench', { timeout: 60_000 });
  const tab = page.getByRole('tab', { name: 'MongoDB' }).first();
  await expect(tab).toBeVisible({ timeout: 60_000 });
  if ((await tab.getAttribute('aria-expanded')) !== 'true') {
    await tab.click();
  }
  await expect(connectionRow(newName)).toBeVisible({ timeout: 60_000 });
});
