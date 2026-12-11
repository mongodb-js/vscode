/* eslint-disable no-empty-pattern */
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
  connectWithConnectionString,
  executeCommand,
  resetConnections,
  copyExtensionLogs,
  TEST_DATABASE_PORT,
} from './helpers';

let electronApp: ElectronApplication;
let page: Page;

const connectionRows = (): ReturnType<Page['locator']> =>
  page
    .getByRole('tree', { name: 'Connections' })
    .getByRole('treeitem', { level: 1 });

async function confirmRemoval(): Promise<void> {
  const dialog = page.locator('.monaco-dialog-box');
  await expect(dialog).toContainText('Are you sure to want to remove');
  await dialog.getByRole('button', { name: 'Yes' }).click();
  await dialog.waitFor({ state: 'hidden', timeout: 10_000 });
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

test('can remove a connection with the command palette', async () => {
  await connectToMongoDB(page);
  await expect(connectionRows()).toHaveCount(1);

  // With a single connection the command goes straight to the confirmation.
  await executeCommand(page, 'MongoDB: Remove Connection...', {
    waitForClose: false,
  });
  await confirmRemoval();

  await expect(connectionRows()).toHaveCount(0, { timeout: 30_000 });
  await expect(page.getByText('No connections found.')).toBeVisible();
});

test('can remove a connection from its context menu', async () => {
  // Two connections: only the chosen one may be removed.
  await connectToMongoDB(page);
  await connectWithConnectionString(
    page,
    `mongodb://localhost:${TEST_DATABASE_PORT}/?appName=second`,
    `localhost:${TEST_DATABASE_PORT}`,
  );
  await expect(connectionRows()).toHaveCount(2, { timeout: 30_000 });
  // Wait for the tree to settle: a right-click mid-refresh can hit another row.
  await expect(
    page.getByRole('tree', { name: 'Connections' }).getByRole('treeitem', {
      name: /^admin/,
    }),
  ).toBeVisible({ timeout: 30_000 });

  // Both rows share a name; connecting the second disconnected the first, so
  // the connected row is the one to remove.
  const connected = /(?<!dis)connected/;
  const removed = connectionRows().filter({ hasText: connected });
  await expect(removed).toHaveCount(1);
  await removed.click({ button: 'right' });
  // A mouse click only highlights the entry in this menu; Enter activates it.
  await page.getByRole('menuitem', { name: 'Remove Connection...' }).hover();
  await page.keyboard.press('Enter');
  await confirmRemoval();

  await expect(connectionRows()).toHaveCount(1, { timeout: 30_000 });
  await expect(connectionRows().first()).not.toContainText(connected);
});
