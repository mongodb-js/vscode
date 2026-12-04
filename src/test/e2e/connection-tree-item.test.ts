/* eslint-disable no-empty-pattern */
// Regression tests for connection tree item ids. VS Code identifies tree items
// by id; when every tree refresh gave connections a new id, a context menu
// opened before a refresh ran its command without the tree item ("Cannot read
// properties of undefined (reading 'connectionId')"), and clicking a
// connection lost the selection.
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
  copyExtensionLogs,
  updateUserSetting,
  TEST_DATABASE_PORT,
} from './helpers';

let electronApp: ElectronApplication;
let page: Page;

const connectionRow = (): ReturnType<Page['locator']> =>
  page
    .getByRole('tree', { name: 'Connections' })
    .getByRole('treeitem', {
      name: new RegExp(`^localhost:${TEST_DATABASE_PORT}(,|$)`),
    })
    .first();

test.beforeAll(async function () {
  await startMongoDB();
  electronApp = await launchVSCode();
  page = await electronApp.firstWindow();
  await waitForExtensionReady(page);
  await connectToMongoDB(page);
  await expect(connectionRow()).toContainText(/(?<!dis)connected/, {
    timeout: 30_000,
  });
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

test('a context menu action still gets its connection after a tree refresh', async () => {
  const sentinel = 'not-a-connection-string';
  await electronApp.evaluate(
    ({ clipboard }, text) => clipboard.writeText(text),
    sentinel,
  );

  await connectionRow().click({ button: 'right' });
  const copyItem = page.getByRole('menuitem', {
    name: 'Copy Connection String',
  });
  await copyItem.hover();

  // Refresh the tree while the menu is open: changing the preset connections
  // reloads the saved connections. The new preset row proves it happened.
  const previous = updateUserSetting('mdb.presetConnections', [
    { name: 'menu-refresh-trigger', connectionString: 'mongodb://localhost:1' },
  ]);
  try {
    await expect(
      page.getByRole('treeitem', { name: /^menu-refresh-trigger/ }),
    ).toBeVisible({ timeout: 30_000 });
    await expect(copyItem).toBeVisible();

    // A mouse click only highlights the item in this menu; Enter runs it.
    await page.keyboard.press('Enter');

    await expect
      .poll(
        () => electronApp.evaluate(({ clipboard }) => clipboard.readText()),
        { timeout: 10_000 },
      )
      .toBe(`mongodb://localhost:${TEST_DATABASE_PORT}/`);
  } finally {
    updateUserSetting('mdb.presetConnections', previous);
  }
});

test('a selected connection stays selected after a tree refresh', async () => {
  await connectionRow().click();
  await expect(connectionRow()).toHaveAttribute('aria-selected', 'true');

  const previous = updateUserSetting('mdb.presetConnections', [
    {
      name: 'selection-refresh-trigger',
      connectionString: 'mongodb://localhost:1',
    },
  ]);
  try {
    await expect(
      page.getByRole('treeitem', { name: /^selection-refresh-trigger/ }),
    ).toBeVisible({ timeout: 30_000 });
    await expect(connectionRow()).toHaveAttribute('aria-selected', 'true');
  } finally {
    updateUserSetting('mdb.presetConnections', previous);
  }
});
