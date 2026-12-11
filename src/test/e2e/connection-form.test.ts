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
  resetConnections,
  executeCommand,
  copyExtensionLogs,
  TEST_DATABASE_PORT,
} from './helpers';

let electronApp: ElectronApplication;
let page: Page;

test.beforeAll(async function () {
  await startMongoDB();
  electronApp = await launchVSCode();
  page = await electronApp.firstWindow();
  await waitForExtensionReady(page);
});

test.beforeEach(async function () {
  await resetConnections(page);
});

// eslint-disable-next-line no-empty-pattern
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

const CONNECTED = /(?<!dis)connected/;

// The "Connections" section header; its toolbar (add connection, "..." menu)
// only shows while it is hovered.
function connectionsHeader(): ReturnType<Page['locator']> {
  return page.getByRole('button', { name: 'Connections Section' });
}

function formFrame(): ReturnType<Page['frameLocator']> {
  return page
    .frameLocator('iframe.webview.ready')
    .frameLocator('#active-frame');
}

// Fills host:port in the already-open connection form and saves & connects.
async function fillFormAndConnect(hostPort: string): Promise<void> {
  const frame = formFrame();
  await expect(frame.getByTestId('connection-form-modal')).toBeVisible();

  // The form opens in "Edit Connection String" mode; switch it off to get the
  // host/port inputs, which live under Advanced Connection Options > General.
  const editSwitch = frame.getByRole('switch', {
    name: 'Edit Connection String',
  });
  if ((await editSwitch.getAttribute('aria-checked')) === 'true') {
    await editSwitch.click();
  }
  await frame
    .getByRole('button', { name: 'Advanced Connection Options' })
    .click();
  await frame
    .getByRole('tablist', { name: 'Advanced Options Tabs' })
    .getByRole('tab', { name: 'General' })
    .click();
  await frame.getByTestId('connection-host-input').first().fill(hostPort);

  await frame.getByRole('button', { name: 'Save & Connect' }).click();

  // A tree row alone doesn't prove success (a failed connect can leave one):
  // the form must close too. Callers check which row is connected.
  await expect(frame.getByTestId('connection-form-modal')).toBeHidden({
    timeout: 60_000,
  });
}

test('connect to localhost via the connection form', async () => {
  // Overview page -> "Open connection form".
  await executeCommand(page, 'MongoDB: Open Overview Page');
  await formFrame().getByLabel('Open connection form').click();
  const hostPort = `localhost:${TEST_DATABASE_PORT}`;
  await fillFormAndConnect(hostPort);

  const row = page.locator('.monaco-list-row', { hasText: hostPort }).first();
  await expect(row).toContainText(CONNECTED, { timeout: 60_000 });
});

// Top-level connection rows for the test server. Earlier tests leave rows with
// the same host in the tree, so the tree-view tests assert that exactly one
// more connection appears instead of looking a row up by name.
function connectionRows(): ReturnType<Page['locator']> {
  return page
    .locator('.monaco-list-row[aria-level="1"]')
    .filter({ hasText: `:${TEST_DATABASE_PORT}` });
}

async function expectOneNewConnectedRow(before: number): Promise<void> {
  await expect(connectionRows()).toHaveCount(before + 1, { timeout: 60_000 });
  await expect(connectionRows().filter({ hasText: CONNECTED })).toHaveCount(1, {
    timeout: 60_000,
  });
}

test('add a connection with the tree view "Add Connection" button', async () => {
  const before = await connectionRows().count();

  // The "+" button opens the overview page, which has the form button.
  await connectionsHeader().hover();
  await page
    .getByRole('button', { name: 'Add MongoDB Connection', exact: true })
    .click();
  await formFrame().getByLabel('Open connection form').click();
  await fillFormAndConnect(`localhost:${TEST_DATABASE_PORT}`);

  await expectOneNewConnectedRow(before);
});

test('add a connection with the tree view "..." menu connection string entry', async () => {
  const before = await connectionRows().count();

  await connectionsHeader().hover();
  await page
    .getByRole('button', { name: 'More Actions...', exact: true })
    .first()
    .click();
  await page
    .getByRole('menuitem', {
      name: 'Add MongoDB Connection with Connection String...',
    })
    .click();

  const quickInput = page.locator('.quick-input-widget input[type="text"]');
  await quickInput.waitFor({ state: 'visible', timeout: 10_000 });
  // appName makes the string differ from the connections saved by earlier tests.
  await quickInput.fill(
    `mongodb://localhost:${TEST_DATABASE_PORT}/?appName=tree-menu`,
  );
  await page.keyboard.press('Enter');

  await expectOneNewConnectedRow(before);
});
