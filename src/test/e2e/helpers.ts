import path from 'path';
import os from 'os';
import fs from 'fs';
import { execSync } from 'child_process';
import {
  _electron as electron,
  expect,
  type ElectronApplication,
  type Locator,
  type Page,
} from '@playwright/test';
import { MongoCluster } from '@mongodb-js/mongodb-runner';
import { downloadAndUnzipVSCode } from '@vscode/test-electron';

export const TEST_DATABASE_PORT = '27088';
export const TEST_DATABASE_URI = `mongodb://localhost:${TEST_DATABASE_PORT}`;
export const TEST_DB_NAME = 'e2eTestDB';

const E2E_TMP_DIR = path.join(os.tmpdir(), 'vscode-e2e-test');
const USER_DATA_DIR = path.join(E2E_TMP_DIR, 'user-data');
const USER_SETTINGS_PATH = path.join(USER_DATA_DIR, 'User', 'settings.json');

let mongoCluster: MongoCluster | undefined;

function killExistingProcessOnPort(port: string): void {
  // lsof won't work on windows. This is just a convenience for local
  // development, so it is fine to skip on windows
  if (process.platform === 'win32') {
    return;
  }
  try {
    const pids = execSync(`lsof -ti :${port}`, { encoding: 'utf-8' }).trim();
    if (pids) {
      for (const pid of pids.split('\n')) {
        console.log(`Killing leftover process ${pid} on port ${port}`);
        process.kill(Number(pid), 'SIGTERM');
      }
    }
  } catch {
    // lsof exits with code 1 when no process is found — that's fine
  }
}

export async function startMongoDB(): Promise<void> {
  killExistingProcessOnPort(TEST_DATABASE_PORT);
  console.log('Starting MongoDB server on port', TEST_DATABASE_PORT);
  mongoCluster = await MongoCluster.start({
    topology: 'standalone',
    tmpDir: path.join(os.tmpdir(), 'vscode-e2e-mongodb-runner'),
    args: ['--port', TEST_DATABASE_PORT],
  });
}

export async function stopMongoDB(): Promise<void> {
  if (mongoCluster) {
    console.log('Stopping MongoDB server');
    await mongoCluster.close();
    mongoCluster = undefined;
  }
}

/**
 * Copy VS Code extension logs from the user-data directory into test-results/
 * so they are uploaded as part of the e2e test artifacts on CI.
 */
export function copyExtensionLogs(): void {
  const logsDir = path.join(USER_DATA_DIR, 'logs');
  const dest = path.join('test-results', 'vscode-logs');
  try {
    if (fs.existsSync(logsDir)) {
      fs.cpSync(logsDir, dest, { recursive: true });
      console.log(`Copied VS Code logs to ${dest}`);

      // Copy the MongoDB extension log to the root of test-results/ for easy access.
      // The path is: <logsDir>/<date>/window1/exthost/mongodb.mongodb-vscode/MongoDB Extension.log
      const dateDirs = fs.readdirSync(logsDir);
      for (const dateDir of dateDirs) {
        const extLog = path.join(
          logsDir,
          dateDir,
          'window1',
          'exthost',
          'mongodb.mongodb-vscode',
          'MongoDB Extension.log',
        );
        if (fs.existsSync(extLog)) {
          fs.copyFileSync(
            extLog,
            path.join('test-results', 'MongoDB Extension.log'),
          );
          console.log(`Copied MongoDB Extension log to test-results/`);
          break;
        }
      }
    }
  } catch (err) {
    console.error('Failed to copy VS Code extension logs:', err);
  }
}

export async function seedDatabase(): Promise<void> {
  const { MongoClient } = await import('mongodb');
  const client = new MongoClient(TEST_DATABASE_URI);
  try {
    await client.connect();
    const db = client.db(TEST_DB_NAME);

    // Drop existing collection if present
    const collections = await db.listCollections({ name: 'sales' }).toArray();
    if (collections.length > 0) {
      await db.dropCollection('sales');
    }

    // Seed with sales data for aggregation testing
    const sales = [
      {
        item: 'widget',
        quantity: 2,
        price: 10.5,
        date: new Date('2024-01-15'),
        region: 'east',
        tags: ['electronics', 'sale'],
      },
      {
        item: 'widget',
        quantity: 5,
        price: 10.5,
        date: new Date('2024-01-20'),
        region: 'west',
        tags: ['electronics'],
      },
      {
        item: 'gadget',
        quantity: 10,
        price: 25.0,
        date: new Date('2024-02-01'),
        region: 'east',
        tags: ['electronics', 'premium'],
      },
      {
        item: 'gadget',
        quantity: 3,
        price: 25.0,
        date: new Date('2024-02-10'),
        region: 'west',
        tags: ['electronics', 'premium', 'sale'],
      },
      {
        item: 'doohickey',
        quantity: 7,
        price: 5.0,
        date: new Date('2024-03-05'),
        region: 'east',
        tags: ['accessories'],
      },
      {
        item: 'doohickey',
        quantity: 1,
        price: 5.0,
        date: new Date('2024-03-15'),
        region: 'west',
        tags: ['accessories', 'sale'],
      },
      {
        item: 'thingamajig',
        quantity: 4,
        price: 50.0,
        date: new Date('2024-01-25'),
        region: 'east',
        tags: ['premium'],
      },
      {
        item: 'thingamajig',
        quantity: 6,
        price: 50.0,
        date: new Date('2024-02-20'),
        region: 'west',
        tags: ['premium', 'sale'],
      },
    ];

    await db.collection('sales').insertMany(sales);
    console.log(`Seeded ${sales.length} documents into ${TEST_DB_NAME}.sales`);
  } finally {
    await client.close();
  }
}

export async function cleanupDatabase(): Promise<void> {
  const { MongoClient } = await import('mongodb');
  const client = new MongoClient(TEST_DATABASE_URI);
  try {
    await client.connect();
    await client.db(TEST_DB_NAME).dropDatabase();
  } finally {
    await client.close();
  }
}

export async function launchVSCode(): Promise<ElectronApplication> {
  const extensionDevelopmentPath = path.resolve(__dirname, '../../../');

  // Download/resolve VS Code Insiders (reuses cached version)
  const vscodeExecutablePath = await downloadAndUnzipVSCode('insiders');

  // Use isolated directories for e2e tests.
  // Remove and recreate the user-data dir so stale connections from previous
  // runs don't accumulate in the sidebar.
  const userDataDir = USER_DATA_DIR;
  const extensionsDir = path.join(E2E_TMP_DIR, 'extensions');
  fs.rmSync(userDataDir, { recursive: true, force: true });
  fs.mkdirSync(userDataDir, { recursive: true });
  fs.mkdirSync(extensionsDir, { recursive: true });

  // Disable welcome page, trust, and other UI distractions via settings
  const settingsDir = path.join(userDataDir, 'User');
  fs.mkdirSync(settingsDir, { recursive: true });
  fs.writeFileSync(
    path.join(settingsDir, 'settings.json'),
    JSON.stringify({
      'workbench.startupEditor': 'none',
      'security.workspace.trust.enabled': false,
      'security.workspace.trust.startupPrompt': 'never',
      'update.mode': 'none',
      'extensions.autoUpdate': false,
      'terminal.integrated.shell.linux': '/bin/bash',
      'workbench.tips.enabled': false,
      'workbench.welcomePage.walkthroughs.openOnInstall': false,
      'telemetry.telemetryLevel': 'off',
      'mdb.confirmRunAll': false,
      // No MCP auto-start prompt; a test that needs it can set 'prompt'.
      'mdb.mcp.server': 'autoStartDisabled',
      'mdb.showOverviewPageAfterInstall': false,
      // Use custom (DOM) dialogs so tests can drive the "save changes?" prompt.
      'window.dialogStyle': 'custom',
    }),
  );

  const electronApp = await electron.launch({
    executablePath: vscodeExecutablePath,
    args: [
      `--extensionDevelopmentPath=${extensionDevelopmentPath}`,
      '--disable-extensions',
      '--disable-gpu',
      '--no-sandbox',
      // On CI (Linux), SecretStorage uses the system keyring
      // (gnome-keyring/kwallet/etc.). If no keyring daemon is available, this
      // call hangs indefinitely, blocking the entire flow.
      '--password-store=basic',
      `--user-data-dir=${userDataDir}`,
      `--extensions-dir=${extensionsDir}`,
      '--skip-release-notes',
      '--skip-welcome',
      '--disable-telemetry',
      '--log=trace',
    ],
    env: {
      ...(process.env as Record<string, string>),
      // NOTE: Do NOT set MDB_IS_TEST here. When MDB_IS_TEST=true, the extension
      // skips activation entirely (VSCODE-700), which means no commands are registered.
      // E2e tests need the real activation flow.
      MDB_IS_TEST: 'false', // It might already be set to 'true' in a workflow
    },
  });

  return electronApp;
}

/**
 * Wait for VS Code to fully initialize and the MongoDB extension to be available.
 */
export async function waitForExtensionReady(page: Page): Promise<void> {
  // Wait for the workbench to be visible
  await page.waitForSelector('.monaco-workbench', { timeout: 30_000 });

  // Wait for the MongoDB extension to fully activate.
  // Click on the MongoDB activity bar icon to open the sidebar, then wait
  // for the "Add Connection" button which appears after activate() runs.
  const mongoDBTab = page.getByRole('tab', { name: 'MongoDB' });
  await mongoDBTab.first().waitFor({ state: 'visible', timeout: 30_000 });
  await mongoDBTab.first().click();

  await page.getByRole('button', { name: 'Add Connection' }).first().waitFor({
    state: 'visible',
    timeout: 30_000,
  });

  // Close all open editor tabs to start clean
  await closeAllEditors(page);

  // Dismiss any notification banners that might appear (MCP, disabled extensions, etc.)
  // Give notifications a short window to appear, then dismiss any that are visible
  const notificationToast = page.locator(
    '.notifications-toasts .notification-toast',
  );
  await notificationToast
    .first()
    .waitFor({ state: 'visible', timeout: 3_000 })
    .catch(() => {});
  const dismissButtons = page.locator(
    '.notifications-toasts .notification-toast .codicon-notifications-clear',
  );
  for (
    let count = await dismissButtons.count();
    count > 0;
    count = await dismissButtons.count()
  ) {
    await dismissButtons
      .first()
      .click()
      .catch(() => {});
    // Wait for this notification to be dismissed before trying the next
    await page
      .waitForFunction(
        (prevCount) =>
          document.querySelectorAll('.notifications-toasts .notification-toast')
            .length < prevCount,
        count,
        { timeout: 2_000 },
      )
      .catch(() => {});
  }

  await executeCommand(page, 'View: Hide Secondary Side Bar');

  // "All installed extensions are temporarily disabled." is just in the way
  const clearNotificationsButton = page.locator(
    '[aria-label*="Clear Notification"]',
  );
  if (
    await clearNotificationsButton
      .isVisible({ timeout: 2_000 })
      .catch(() => false)
  ) {
    await clearNotificationsButton.click();
  }

  // Ensure keyboard focus is on the main workbench editor area
  await page.locator('.monaco-workbench .part.editor').click({ force: true });

  //await page.pause(); // For debugging: opens Playwright inspector to see the state of the app at this point
}

/**
 * Close all open editor tabs.
 */
export async function closeAllEditors(page: Page): Promise<void> {
  await executeCommand(page, 'View: Close All Editors');

  // Discard unsaved changes if the "save changes?" prompt appears.
  const dontSave = page.getByRole('button', { name: "Don't Save" });
  if (await dontSave.isVisible({ timeout: 2_000 }).catch(() => false)) {
    await dontSave.click();
  }

  // Wait until all editor tabs are closed.
  await page
    .locator('.editor-group-container .tab')
    .first()
    .waitFor({ state: 'hidden', timeout: 5_000 })
    .catch(() => {});
}

/**
 * Open the VS Code Command Palette and execute a command.
 */
export async function executeCommand(
  page: Page,
  command: string,
  options?: { waitForClose?: boolean },
): Promise<void> {
  const isMac = process.platform === 'darwin';

  // Open command palette
  if (isMac) {
    await page.keyboard.press('Meta+Shift+KeyP');
  } else {
    await page.keyboard.press('Control+Shift+KeyP');
  }

  // Wait for the command palette input to appear
  const quickInput = page.locator('.quick-input-widget input[type="text"]');
  await quickInput.waitFor({ state: 'visible', timeout: 5_000 });

  // Clear any existing text and type the command
  await quickInput.fill('>' + command);

  // Wait for matching commands to appear in the quick pick list
  await page
    .locator('.quick-input-list .monaco-list-row')
    .first()
    .waitFor({ state: 'visible', timeout: 5_000 });

  // Take a screenshot to make it easier to debug test failures in CI
  const slug = command
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  await page.screenshot({
    path: path.join('test-results', `command-${slug}.png`),
  });

  // Verify the expected command is first in the list
  const firstRow = page.locator('.quick-input-list .monaco-list-row').first();
  await expect(firstRow).toContainText(command, { timeout: 5_000 });

  // Select the first matching item
  await page.keyboard.press('Enter');

  // Wait for the command palette to close
  if (options?.waitForClose !== false) {
    await page
      .locator('.quick-input-widget')
      .waitFor({ state: 'hidden', timeout: 5_000 });
  }
}

/**
 * Connect to MongoDB by executing the connectWithURI command.
 */
export async function connectToMongoDB(page: Page): Promise<void> {
  await connectWithConnectionString(
    page,
    TEST_DATABASE_URI,
    `localhost:${TEST_DATABASE_PORT}`,
  );
}

/**
 * Connect with "MongoDB: Connect with Connection String" and wait for the new
 * tree row containing `rowText` (the host:port the connection is listed under).
 */
export async function connectWithConnectionString(
  page: Page,
  connectionString: string,
  rowText: string,
): Promise<void> {
  const connectionRows = page
    .getByRole('tree', { name: 'Connections' })
    .getByRole('treeitem', { level: 1 });
  const rowsBefore = await connectionRows.count();

  // Step 1: Execute the connect command (don't wait for close since it opens an input box)
  await executeCommand(page, 'MongoDB: Connect with Connection String', {
    waitForClose: false,
  });

  // Step 2: Wait for the connection string input box to appear.
  // VS Code reuses the quick-input widget. After the command palette closes,
  // showInputBox opens a new one. Wait for the placeholder text that the
  // extension sets on the connection string input as a positive signal.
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

  // The input box should now be visible with the connection string placeholder
  const quickInput = page.locator('.quick-input-widget input[type="text"]');
  await quickInput.waitFor({ state: 'visible', timeout: 10_000 });

  // Step 3: Type the connection string and submit
  await quickInput.fill(connectionString);
  await page.keyboard.press('Enter');

  // Step 4: The command always saves a new connection, so wait for one more
  // row. Waiting for `rowText` alone passes at once if another connection
  // already has the same name.
  await expect(connectionRows).toHaveCount(rowsBefore + 1, {
    timeout: 30_000,
  });
  await expect(connectionRows.filter({ hasText: rowText })).not.toHaveCount(0);
}

/**
 * Create a new playground file with the given content (without running it).
 */
export async function createPlayground(
  electronApp: ElectronApplication,
  page: Page,
  playgroundContent: string,
): Promise<void> {
  const isMac = process.platform === 'darwin';

  await executeCommand(page, 'MongoDB: Create MongoDB Playground');

  const editorViewLines = page.locator('.monaco-editor .view-lines').first();
  await editorViewLines.waitFor({ state: 'visible', timeout: 30_000 });

  // Dismiss any notifications that may have appeared (e.g. MCP auto-start)
  // and could steal keyboard focus from the editor.
  const dismissButtons = page.locator(
    '.notifications-toasts .notification-toast .codicon-notifications-clear',
  );
  for (
    let count = await dismissButtons.count();
    count > 0;
    count = await dismissButtons.count()
  ) {
    await dismissButtons
      .first()
      .click()
      .catch(() => {});
    await page
      .waitForFunction(
        (prevCount) =>
          document.querySelectorAll('.notifications-toasts .notification-toast')
            .length < prevCount,
        count,
        { timeout: 2_000 },
      )
      .catch(() => {});
  }

  // Replace the template content with ours. Pasting from the clipboard avoids
  // Monaco's auto-closing brackets/indentation mangling the content.
  await editorViewLines.click();
  await electronApp.evaluate(
    ({ clipboard }, text) => clipboard.writeText(text),
    playgroundContent,
  );
  await page.keyboard.press(isMac ? 'Meta+KeyA' : 'Control+KeyA');
  await page.keyboard.press(isMac ? 'Meta+KeyV' : 'Control+KeyV');
}

/**
 * Create a new playground file with the given content and run it.
 */
export async function createAndRunPlayground(
  electronApp: ElectronApplication,
  page: Page,
  playgroundContent: string,
): Promise<void> {
  await createPlayground(electronApp, page, playgroundContent);

  // Run the playground (confirmRunAll is disabled in settings)
  await executeCommand(page, 'MongoDB: Run All From Playground');

  // If a modal confirmation dialog appears despite settings, accept it
  const confirmButton = page.getByRole('button', { name: 'Yes' });
  if (await confirmButton.isVisible({ timeout: 2_000 }).catch(() => false)) {
    await confirmButton.click();
  }
}

/**
 * Update a key in the user settings.json. VS Code watches this file and
 * picks up changes without a window reload. Pass `undefined` to delete the
 * key. Returns the previous value.
 */
export function updateUserSetting(key: string, value: unknown): unknown {
  const raw = fs.readFileSync(USER_SETTINGS_PATH, 'utf-8');
  const settings = JSON.parse(raw) as Record<string, unknown>;
  const previous = settings[key];
  if (value === undefined) {
    delete settings[key];
  } else {
    settings[key] = value;
  }
  fs.writeFileSync(USER_SETTINGS_PATH, JSON.stringify(settings));
  return previous;
}

/**
 * Put a fake `mongosh` first on PATH (picked up by VS Code's terminals). It
 * records its first argument, the connection string, in `outFile`. Call after
 * `launchVSCode`, which rewrites settings.json. Remove `binDir` when done.
 */
export function installFakeMongosh(): { binDir: string; outFile: string } {
  const binDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fake-mongosh-'));
  const outFile = path.join(binDir, 'argv.txt');
  if (process.platform === 'win32') {
    fs.writeFileSync(
      path.join(binDir, 'mongosh.cmd'),
      '@echo off\r\necho %*>"%MDB_FAKE_MONGOSH_OUT%"\r\n',
    );
  } else {
    const bin = path.join(binDir, 'mongosh');
    fs.writeFileSync(
      bin,
      '#!/bin/sh\nprintf \'%s\' "$1" > "$MDB_FAKE_MONGOSH_OUT"\n',
    );
    fs.chmodSync(bin, 0o755);
  }

  const key = {
    win32: 'windows',
    darwin: 'osx',
    linux: 'linux',
  }[process.platform as 'win32' | 'darwin' | 'linux'];
  // Run the terminal with cmd.exe on Windows and /bin/sh elsewhere.
  updateUserSetting(`terminal.integrated.profiles.${key}`, {
    'e2e-shell': {
      path:
        process.platform === 'win32'
          ? (process.env.ComSpec ?? 'C:\\Windows\\System32\\cmd.exe')
          : '/bin/sh',
    },
  });
  updateUserSetting(`terminal.integrated.defaultProfile.${key}`, 'e2e-shell');
  updateUserSetting(`terminal.integrated.env.${key}`, {
    PATH: `${binDir}${path.delimiter}\${env:PATH}`,
    MDB_FAKE_MONGOSH_OUT: outFile,
  });
  return { binDir, outFile };
}

export async function getEditorText(
  editorGroup: Locator,
  electronApp: ElectronApplication,
): Promise<string> {
  await editorGroup.locator('.monaco-editor').first().click();

  // Select all, copy, and then read it from the clipboard.
  // The editors virtualize the content so we can't pull directly from the DOM.
  const isMac = process.platform === 'darwin';
  await editorGroup.page().keyboard.press(isMac ? 'Meta+A' : 'Control+A');
  await editorGroup.page().keyboard.press(isMac ? 'Meta+C' : 'Control+C');

  return electronApp.evaluate(({ clipboard }) => clipboard.readText());
}

/**
 * Put the window back into a known state between tests: close all editors and
 * remove every saved connection (disconnecting the active one) and expand the
 * sidebar sections a test may have collapsed. Tests in a file share one VS
 * Code window, so without this they leak state into each other.
 */
export async function resetConnections(page: Page): Promise<void> {
  await closeAllEditors(page);

  for (const section of ['Connections', 'Playgrounds', 'Help and Feedback']) {
    const header = page.getByRole('button', { name: `${section} Section` });
    if ((await header.getAttribute('aria-expanded')) === 'false') {
      await header.click();
    }
  }

  const rows = page
    .getByRole('tree', { name: 'Connections' })
    .getByRole('treeitem', { level: 1 });
  const dialog = page.locator('.monaco-dialog-box');
  const pickPlaceholder = page.locator(
    '.quick-input-widget input[placeholder^="Choose a connection to remove"]',
  );

  // Bounded so a broken removal fails loudly instead of looping forever.
  for (let attempts = 0; (await rows.count()) > 0; attempts++) {
    if (attempts >= 20) {
      throw new Error('Could not remove all saved connections.');
    }
    const before = await rows.count();

    await executeCommand(page, 'MongoDB: Remove Connection...', {
      waitForClose: false,
    });

    // With several connections the command asks which one to remove (take the
    // first); with a single one it goes straight to the confirmation.
    await pickPlaceholder.or(dialog).first().waitFor({ timeout: 10_000 });
    if (await pickPlaceholder.isVisible()) {
      await page.keyboard.press('Enter');
    }
    await dialog.getByRole('button', { name: 'Yes' }).click();
    await dialog.waitFor({ state: 'hidden', timeout: 10_000 });

    await expect(rows).toHaveCount(before - 1, { timeout: 30_000 });
  }
}

/**
 * Get the visible text content of the data browsing webview.
 */
export async function getDataBrowserContent(
  page: Page,
): Promise<{ frameLocator: ReturnType<Page['frameLocator']> }> {
  // The data browser opens in a webview panel; we need to find the iframe
  // VS Code renders webviews inside nested iframes
  const webviewFrame = page.frameLocator('iframe.webview.ready');
  const innerFrame = webviewFrame.frameLocator('#active-frame');
  return Promise.resolve({ frameLocator: innerFrame });
}
