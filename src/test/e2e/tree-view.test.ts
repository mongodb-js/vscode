/* eslint-disable no-empty-pattern */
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
  connectToMongoDB,
  executeCommand,
  connectWithConnectionString,
  getDataBrowserContent,
  resetConnections,
  copyExtensionLogs,
  TEST_DATABASE_PORT,
  TEST_DB_NAME,
} from './helpers';

let electronApp: ElectronApplication;
let page: Page;

test.beforeAll(async function () {
  await startMongoDB();
  await seedDatabase();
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
  await cleanupDatabase();
  await stopMongoDB();
});

test('a connected connection shows databases, collections and documents in the tree view', async () => {
  const tree = page.getByRole('tree', { name: 'Connections' });
  const item = (name: RegExp): ReturnType<Page['locator']> =>
    tree.getByRole('treeitem', { name }).first();
  const expand = async (name: RegExp): Promise<void> => {
    await item(name).click();
    await page.keyboard.press('ArrowRight');
  };

  await connectToMongoDB(page);

  // Databases: the seeded one is listed next to the system databases.
  await expect(item(/^localhost:\d+/)).toContainText(/(?<!dis)connected/, {
    timeout: 30_000,
  });
  for (const db of ['admin', 'config', 'local', TEST_DB_NAME]) {
    await expect(item(new RegExp(`^${db},`))).toBeVisible();
  }

  // Collections: expanding the database lists the seeded collection.
  await expand(new RegExp(`^${TEST_DB_NAME},`));
  await expect(item(/^sales,/)).toBeVisible({ timeout: 30_000 });

  // Expanding the collection shows its documents (with the count), schema
  // and indexes.
  await expand(/^sales,/);
  await expect(item(/^Collection Documents - 8/)).toBeVisible({
    timeout: 30_000,
  });
  await expect(item(/^Derived Document Schema/)).toBeVisible();
  await expect(item(/^Collection Indexes/)).toBeVisible();

  // Documents: opening the "Documents" item shows the seeded documents.
  await item(/^Collection Documents - 8/).click();
  const { frameLocator } = await getDataBrowserContent(page);
  await expect(frameLocator.getByText('1-8 of 8')).toBeVisible({
    timeout: 30_000,
  });
  await expect(frameLocator.getByText("'widget'").first()).toBeVisible();
  await expect(frameLocator.getByText("'thingamajig'").first()).toBeVisible();
});

test("a collection's schema is shown in the tree view", async () => {
  const tree = page.getByRole('tree', { name: 'Connections' });
  const item = (name: RegExp): ReturnType<Page['locator']> =>
    tree.getByRole('treeitem', { name }).first();

  await connectToMongoDB(page);

  // The tree is virtualized, so only rows that fit on screen exist. Collapse
  // the other sections to give the Connections tree the whole sidebar.
  for (const section of ['Playgrounds', 'Help and Feedback']) {
    const header = page.getByRole('button', { name: `${section} Section` });
    if ((await header.getAttribute('aria-expanded')) === 'true') {
      await header.click();
    }
  }

  const expand = async (name: RegExp): Promise<void> => {
    await item(name).click();
    await page.keyboard.press('ArrowRight');
  };
  await expand(new RegExp(`^${TEST_DB_NAME},`));
  await expand(/^sales,/);
  await expand(/^Derived Document Schema/);

  // Every field of the seeded documents is listed with its type.
  for (const field of [
    /^_id - ObjectId/,
    /^date - Date/,
    /^item - String/,
    /^price - Int32,Double/,
    /^quantity - Int32/,
    /^region - String/,
    /^tags - Array/,
  ]) {
    await expect(item(field)).toBeVisible({ timeout: 30_000 });
  }
});

const SECOND_PORT = '27089';
const SECOND_DB_NAME = 'e2eSecondDB';

test("can switch between connections and see each one's databases", async () => {
  const tree = page.getByRole('tree', { name: 'Connections' });
  const item = (name: RegExp): ReturnType<Page['locator']> =>
    tree.getByRole('treeitem', { name }).first();
  const connection = (port: string): ReturnType<Page['locator']> =>
    item(new RegExp(`^localhost:${port}(,|$)`));
  // A disconnected row's label has no ", has actions" suffix.
  const connected = /(?<!dis)connected/;

  // A second server with its own database.
  const second = await MongoCluster.start({
    topology: 'standalone',
    tmpDir: path.join(os.tmpdir(), 'vscode-e2e-mongodb-runner-second'),
    args: ['--port', SECOND_PORT],
  });
  try {
    const { MongoClient } = await import('mongodb');
    const client = new MongoClient(`mongodb://localhost:${SECOND_PORT}`);
    try {
      await client.db(SECOND_DB_NAME).collection('items').insertOne({ a: 1 });
    } finally {
      await client.close();
    }

    // Collapse the other sections: the tree is virtualized.
    for (const section of ['Playgrounds', 'Help and Feedback']) {
      const header = page.getByRole('button', { name: `${section} Section` });
      if ((await header.getAttribute('aria-expanded')) === 'true') {
        await header.click();
      }
    }

    // 1. First connection: its databases are shown.
    await connectToMongoDB(page);
    await expect(connection(TEST_DATABASE_PORT)).toContainText(connected, {
      timeout: 30_000,
    });
    await expect(item(new RegExp(`^${TEST_DB_NAME},`))).toBeVisible();
    await expect(item(new RegExp(`^${SECOND_DB_NAME},`))).toHaveCount(0);

    // 2. Switch to a second connection: its databases replace the first's.
    await connectWithConnectionString(
      page,
      `mongodb://localhost:${SECOND_PORT}`,
      `localhost:${SECOND_PORT}`,
    );
    await expect(connection(SECOND_PORT)).toContainText(connected, {
      timeout: 30_000,
    });
    await expect(connection(TEST_DATABASE_PORT)).not.toContainText(connected);
    await expect(item(new RegExp(`^${SECOND_DB_NAME},`))).toBeVisible({
      timeout: 30_000,
    });
    await expect(item(new RegExp(`^${TEST_DB_NAME},`))).toHaveCount(0);

    // 3. Switch back from the tree to the first, saved connection.
    await connection(TEST_DATABASE_PORT).click();
    await page.keyboard.press('ArrowRight');
    await expect(connection(TEST_DATABASE_PORT)).toContainText(connected, {
      timeout: 30_000,
    });
    await expect(connection(SECOND_PORT)).not.toContainText(connected);
    await expect(item(new RegExp(`^${TEST_DB_NAME},`))).toBeVisible({
      timeout: 30_000,
    });
    await expect(item(new RegExp(`^${SECOND_DB_NAME},`))).toHaveCount(0);
  } finally {
    await second.close();
  }
});

test('can copy a connection string from the connection context menu', async () => {
  const row = page
    .getByRole('tree', { name: 'Connections' })
    .getByRole('treeitem', {
      name: new RegExp(`^localhost:${TEST_DATABASE_PORT}(,|$)`),
    })
    .first();
  const connected = /(?<!dis)connected/;

  const copyViaContextMenu = async (): Promise<string> => {
    // A sentinel proves the clipboard was written by the menu action.
    await electronApp.evaluate(({ clipboard }) =>
      clipboard.writeText('not-a-connection-string'),
    );
    await row.click({ button: 'right' });
    // A mouse click only highlights the entry in this menu; Enter activates it.
    await page
      .getByRole('menuitem', { name: 'Copy Connection String' })
      .hover();
    await page.keyboard.press('Enter');
    await expect
      .poll(
        () => electronApp.evaluate(({ clipboard }) => clipboard.readText()),
        { timeout: 10_000 },
      )
      .not.toBe('not-a-connection-string');
    return electronApp.evaluate(({ clipboard }) => clipboard.readText());
  };
  const expectIsConnectionString = (copied: string): void => {
    const url = new URL(copied);
    expect(url.protocol).toBe('mongodb:');
    expect(url.host).toBe(`localhost:${TEST_DATABASE_PORT}`);
  };

  // Connected connection.
  await connectToMongoDB(page);
  await expect(row).toContainText(connected, { timeout: 30_000 });
  expectIsConnectionString(await copyViaContextMenu());

  // Disconnected connection (the menu entry exists there too).
  await executeCommand(page, 'MongoDB: Disconnect');
  await expect(row).not.toContainText(connected, { timeout: 30_000 });
  expectIsConnectionString(await copyViaContextMenu());
});
