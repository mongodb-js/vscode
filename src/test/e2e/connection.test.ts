/* eslint-disable no-empty-pattern */
// Manual-test matrix: "Connect on Windows" (saved connection). Runs on every
// OS in CI, so it also covers Windows: a connection made once is saved,
// survives a window reload, and can be connected to again from the tree.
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

test('saved connection persists across a reload and can be reconnected', async () => {
  const row = (): ReturnType<Page['locator']> =>
    page
      .locator('.monaco-list-row', {
        hasText: `localhost:${TEST_DATABASE_PORT}`,
      })
      .first();
  // The tree row's accessible text ends with "connected" when connected;
  // "(?<!dis)" so a disconnected row doesn't match.
  const connected = /(?<!dis)connected/;

  // 1. Connect (this saves the connection).
  await connectToMongoDB(page);
  await expect(row()).toContainText(connected);

  // 2. Disconnect: the connection stays in the tree, no longer connected.
  await executeCommand(page, 'MongoDB: Disconnect');
  await expect(row()).toBeVisible();
  await expect(row()).not.toContainText(connected);

  // 3. Reload the window: the saved connection must still be listed.
  // Register the wait first so it can't resolve against the old document.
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
  await expect(row()).toBeVisible({ timeout: 60_000 });
  await expect(row()).not.toContainText(connected);

  // 4. Connect again from the saved connection by expanding it.
  await row().click();
  await page.keyboard.press('ArrowRight');
  await expect(row()).toContainText(connected, { timeout: 60_000 });
});

test('a connection that fails to connect is shown in the tree with the grey (inactive) icon', async () => {
  const hostPort = 'localhost:1';
  const row = page.locator('.monaco-list-row', { hasText: hostPort }).first();

  // Sanity check that the icon assertion can tell the two apart: a connected
  // server shows the green leaf.
  await connectToMongoDB(page);
  await expect(
    page
      .locator('.monaco-list-row', {
        hasText: `localhost:${TEST_DATABASE_PORT}`,
      })
      .first()
      .locator('.custom-view-tree-node-item-icon'),
  ).toHaveCSS('background-image', /connection-active\.svg/);

  await executeCommand(page, 'MongoDB: Connect with Connection String', {
    waitForClose: false,
  });
  // Wait for the extension's input box (by its placeholder), not just any
  // quick input, before typing.
  await page.waitForFunction(
    () => {
      const input = document.querySelector<HTMLInputElement>(
        '.quick-input-widget input[type="text"]',
      );
      return (
        input &&
        input.offsetParent !== null &&
        input.placeholder.includes('mongodb')
      );
    },
    { timeout: 30_000 },
  );
  const quickInput = page.locator('.quick-input-widget input[type="text"]');
  // Nothing listens on port 1; keep server selection short so it fails fast.
  await quickInput.fill(`mongodb://${hostPort}/?serverSelectionTimeoutMS=2000`);
  await page.keyboard.press('Enter');

  // The row is saved and shown while it is still connecting, with the same
  // icon, so wait for the attempt to fail first.
  await expect(
    page.locator('.notification-list-item', { hasText: 'Unable to connect' }),
  ).toBeVisible();
  await expect(row).toBeVisible();
  await expect(row).not.toContainText(/connecting|(?<!dis)connected/);

  // The grey leaf (connection-inactive.svg), not the green one.
  const icon = row.locator('.custom-view-tree-node-item-icon');
  await expect(icon).toHaveCSS('background-image', /connection-inactive\.svg/);
});
