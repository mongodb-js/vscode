import os from 'os';
import path from 'path';
import { MongoCluster } from '@mongodb-js/mongodb-runner';
import {
  test,
  expect,
  type ElectronApplication,
  type Page,
} from '@playwright/test';
import {
  startMongoDB,
  stopMongoDB,
  seedDatabase,
  cleanupDatabase,
  launchVSCode,
  waitForExtensionReady,
  closeAllEditors,
  connectToMongoDB,
  connectWithConnectionString,
  createAndRunPlayground,
  createPlayground,
  executeCommand,
  getDataBrowserContent,
  resetConnections,
  copyExtensionLogs,
  TEST_DATABASE_PORT,
  TEST_DB_NAME,
} from './helpers';

const SECOND_PORT = '27089';
const SECOND_DB_NAME = 'e2eSecondDB';
const SECOND_MARKER = 'second-server-marker';

let electronApp: ElectronApplication;
let page: Page;
let second: MongoCluster | undefined;

const overviewFrame = (): ReturnType<Page['frameLocator']> =>
  page.frameLocator('iframe.webview.ready').frameLocator('#active-frame');

// A connection row's label ends with "connected" once the connection is
// established ("(?<!dis)" so a disconnected row doesn't match).
async function expectConnected(port: string): Promise<void> {
  await expect(
    page
      .getByRole('tree', { name: 'Connections' })
      .getByRole('treeitem', { name: new RegExp(`^localhost:${port}(,|$)`) })
      .first(),
  ).toContainText(/(?<!dis)connected/, { timeout: 60_000 });
}

// Connect to the first server and wait until it is really connected, so a
// later switch can't cancel a connection that is still pending.
async function connectToFirstServer(): Promise<void> {
  await connectToMongoDB(page);
  await expectConnected(TEST_DATABASE_PORT);
}

async function switchToSecondConnection(): Promise<void> {
  await connectWithConnectionString(
    page,
    `mongodb://localhost:${SECOND_PORT}`,
    `localhost:${SECOND_PORT}`,
  );
  await expectConnected(SECOND_PORT);
}

test.beforeAll(async function () {
  await startMongoDB();
  await seedDatabase();

  // A second server with its own database and collection.
  second = await MongoCluster.start({
    topology: 'standalone',
    tmpDir: path.join(os.tmpdir(), 'vscode-e2e-mongodb-runner-second'),
    args: ['--port', SECOND_PORT],
  });
  const { MongoClient } = await import('mongodb');
  const client = new MongoClient(`mongodb://localhost:${SECOND_PORT}`);
  try {
    await client
      .db(SECOND_DB_NAME)
      .collection('items')
      .insertOne({ marker: SECOND_MARKER });
  } finally {
    await client.close();
  }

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
  await second?.close();
  await cleanupDatabase();
  await stopMongoDB();
});

test('the overview page shows the new connection after switching connections', async () => {
  await connectToFirstServer();
  await executeCommand(page, 'MongoDB: Open Overview Page');

  const frame = overviewFrame();
  await expect(frame.getByText('Connected to:')).toBeVisible();
  await expect(
    frame.getByText(`localhost:${TEST_DATABASE_PORT}`),
  ).toBeVisible();

  // Switching while the overview page is open updates it in place.
  await switchToSecondConnection();
  await expect(frame.getByText(`localhost:${SECOND_PORT}`)).toBeVisible();
  await expect(frame.getByText(`localhost:${TEST_DATABASE_PORT}`)).toHaveCount(
    0,
  );
  await expect(frame.getByText('Connected to:')).toBeVisible();

  // And a freshly opened overview page shows the new connection too.
  await closeAllEditors(page);
  await executeCommand(page, 'MongoDB: Open Overview Page');
  await expect(frame.getByText(`localhost:${SECOND_PORT}`)).toBeVisible();
  await expect(frame.getByText(`localhost:${TEST_DATABASE_PORT}`)).toHaveCount(
    0,
  );
});

test('a playground run targets the new server after switching connections', async () => {
  await connectToFirstServer();
  await switchToSecondConnection();

  // The same playground code can only succeed against the second server.
  await createAndRunPlayground(
    electronApp,
    page,
    [`use('${SECOND_DB_NAME}');`, '', 'db.items.find({});'].join('\n'),
  );

  await expect(
    page.locator('.tab .label-name', { hasText: /Playground Result/ }).first(),
  ).toBeVisible({ timeout: 30_000 });
  const { frameLocator } = await getDataBrowserContent(page);
  await expect(frameLocator.getByText(SECOND_MARKER).first()).toBeVisible({
    timeout: 30_000,
  });
});

test('playground completions come from the new server after switching connections', async () => {
  await connectToFirstServer();
  await switchToSecondConnection();
  await createPlayground(electronApp, page, '');

  const editor = page.locator('.monaco-editor').first();
  const mod = process.platform === 'darwin' ? 'Meta' : 'Control';
  const suggestions = page.locator('.suggest-widget .monaco-list-row');

  await editor.click();
  const code = "use('e2e');";
  await electronApp.evaluate(
    ({ clipboard }, text) => clipboard.writeText(text),
    code,
  );
  await page.keyboard.press(`${mod}+KeyA`);
  await page.keyboard.press(`${mod}+KeyV`);
  await expect
    .poll(async () =>
      (await editor.locator('.view-lines').innerText()).replace(/\u00a0/g, ' '),
    )
    .toContain(code);
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('ArrowLeft');
  }

  // Database names come from the connected server via the language server,
  // which can lag behind the connection change: retry the trigger.
  await expect(async () => {
    await page.keyboard.press('Control+Space');
    await expect(
      suggestions.filter({ hasText: SECOND_DB_NAME }).first(),
    ).toBeVisible({ timeout: 3_000 });
  }).toPass({ timeout: 60_000 });

  // The first server's database is no longer offered.
  await expect(suggestions.filter({ hasText: TEST_DB_NAME })).toHaveCount(0);
});
