import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import {
  test,
  expect,
  type ElectronApplication,
  type Page,
} from '@playwright/test';
import { MongoCluster } from '@mongodb-js/mongodb-runner';
import {
  launchVSCode,
  waitForExtensionReady,
  executeCommand,
  createAndRunPlayground,
  closeAllEditors,
  getEditorText,
  copyExtensionLogs,
  updateUserSetting,
  installFakeMongosh,
} from './helpers';

const TLS_PORT = '27090';

let electronApp: ElectronApplication;
let page: Page;
let cluster: MongoCluster;
let certsDir: string;
let fakeMongosh: { binDir: string; outFile: string };

const HOST_PORT = `localhost:${TLS_PORT}`;
const CONNECTED = /(?<!dis)connected/;

function generateCerts(dir: string): void {
  const openssl = (...args: string[]): void => {
    execFileSync('openssl', args, { cwd: dir, stdio: 'pipe' });
  };
  openssl(
    'req',
    '-x509',
    '-newkey',
    'rsa:2048',
    '-nodes',
    '-keyout',
    'ca.key',
    '-out',
    'ca.pem',
    '-subj',
    '/CN=e2e-tls-ca',
    '-days',
    '2',
  );
  fs.writeFileSync(
    path.join(dir, 'san.cnf'),
    'subjectAltName=DNS:localhost,IP:127.0.0.1',
  );
  for (const name of ['server', 'client']) {
    openssl(
      'req',
      '-newkey',
      'rsa:2048',
      '-nodes',
      '-keyout',
      `${name}.key`,
      '-out',
      `${name}.csr`,
      '-subj',
      '/CN=localhost',
    );
    openssl(
      'x509',
      '-req',
      '-in',
      `${name}.csr`,
      '-CA',
      'ca.pem',
      '-CAkey',
      'ca.key',
      '-CAcreateserial',
      '-out',
      `${name}.crt`,
      '-days',
      '2',
      '-extfile',
      'san.cnf',
    );
    fs.writeFileSync(
      path.join(dir, `${name}.pem`),
      fs.readFileSync(path.join(dir, `${name}.key`), 'utf8') +
        fs.readFileSync(path.join(dir, `${name}.crt`), 'utf8'),
    );
  }
}

test.beforeAll(async function () {
  certsDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vscode-e2e-tls-'));
  generateCerts(certsDir);
  fs.mkdirSync(path.join(certsDir, 'data'));
  cluster = await MongoCluster.start({
    topology: 'standalone',
    tmpDir: path.join(certsDir, 'data'),
    args: [
      '--port',
      TLS_PORT,
      '--tlsMode',
      'requireTLS',
      '--tlsCertificateKeyFile',
      path.join(certsDir, 'server.pem'),
      '--tlsCAFile',
      path.join(certsDir, 'ca.pem'),
    ],
  });
  // No --tlsAllowConnectionsWithoutCertificates: the server requires a client
  // certificate, so the tests fail if the client certificate path is lost.
  // (mongodb-runner adds its own client key to connect.)

  // A document to find from the playground.
  const { MongoClient } = await import('mongodb');
  const client = new MongoClient(`mongodb://${HOST_PORT}`, {
    tls: true,
    tlsCAFile: path.join(certsDir, 'ca.pem'),
    tlsCertificateKeyFile: path.join(certsDir, 'client.pem'),
  });
  try {
    await client
      .db('e2eTlsDB')
      .collection('items')
      .insertOne({ name: 'tls-secured' });
  } finally {
    await client.close();
  }

  electronApp = await launchVSCode();
  updateUserSetting('files.simpleDialog.enable', true);
  fakeMongosh = installFakeMongosh();
  page = await electronApp.firstWindow();
  await waitForExtensionReady(page);
});

test.afterAll(async function () {
  copyExtensionLogs();
  await electronApp?.close();
  await cluster?.close();
  fs.rmSync(certsDir, { recursive: true, force: true });
  if (fakeMongosh) {
    fs.rmSync(fakeMongosh.binDir, { recursive: true, force: true });
  }
});

test.afterEach(async function () {
  const testInfo = test.info();
  if (testInfo.status !== testInfo.expectedStatus && page) {
    await page.screenshot({ path: testInfo.outputPath('failure.png') });
  }
});

const connectionRow = (): ReturnType<Page['locator']> =>
  page.locator('.monaco-list-row', { hasText: HOST_PORT }).first();

const formFrame = (): ReturnType<Page['frameLocator']> =>
  page.frameLocator('iframe.webview.ready').frameLocator('#active-frame');

// "Select a file…" opens VS Code's file dialog; `files.simpleDialog.enable`
// (set in beforeAll) makes it an in-window quick input instead of a native
// one, so the test can type the path.
async function chooseFile(which: 'ca' | 'client', file: string): Promise<void> {
  // A button stops saying "Select a file…" once it has a file, so the CA
  // button is the first one and the client certificate button the last one.
  const buttons = formFrame().getByRole('button', { name: 'Select a file…' });
  await (which === 'ca' ? buttons.first() : buttons.last()).click();
  const input = page.getByRole('textbox', { name: 'Folder path' });
  await input.waitFor({ state: 'visible', timeout: 10_000 });
  await input.fill(file);
  // Enter only completes the path in this dialog; OK accepts it.
  await page.getByRole('button', { name: 'OK' }).click();
  await input.waitFor({ state: 'hidden', timeout: 10_000 });
}

// The tests below build on each other (the saved connection created in the
// first one is reconnected in the second and then used by the playground and
// the shell), so they run in order in one window.
test.describe.configure({ mode: 'serial' });

test('Connection form > connect via SSL with a CA file and client certificate', async () => {
  await executeCommand(page, 'MongoDB: Open Overview Page');
  const frame = formFrame();
  await frame.getByLabel('Open connection form').click();
  await expect(frame.getByTestId('connection-form-modal')).toBeVisible();

  // Switch off "Edit Connection String" to get the host/port inputs.
  const editSwitch = frame.getByRole('switch', {
    name: 'Edit Connection String',
  });
  if ((await editSwitch.getAttribute('aria-checked')) === 'true') {
    await editSwitch.click();
  }
  await frame
    .getByRole('button', { name: 'Advanced Connection Options' })
    .click();
  const tabs = frame.getByRole('tablist', { name: 'Advanced Options Tabs' });
  await tabs.getByRole('tab', { name: 'General' }).click();
  await frame.getByTestId('connection-host-input').first().fill(HOST_PORT);

  // TLS/SSL tab: turn TLS on, then pick the CA and the client certificate.
  await tabs.getByRole('tab', { name: 'TLS/SSL' }).click();
  await frame.getByRole('radio', { name: 'On' }).check({ force: true });
  await chooseFile('ca', path.join(certsDir, 'ca.pem'));
  await chooseFile('client', path.join(certsDir, 'client.pem'));

  await frame.getByRole('button', { name: 'Save & Connect' }).click();

  // The form closes only when the connection succeeds.
  await expect(frame.getByTestId('connection-form-modal')).toBeHidden({
    timeout: 60_000,
  });
  await expect(connectionRow()).toContainText(CONNECTED, { timeout: 60_000 });
});

test('Saved connection > reconnect via SSL after a reload', async () => {
  await executeCommand(page, 'MongoDB: Disconnect');
  await expect(connectionRow()).not.toContainText(CONNECTED, {
    timeout: 30_000,
  });

  // Reload the window: the saved connection, with its certificate paths, must
  // still be there. Register the wait first so it can't resolve against the
  // old document.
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
  await expect(connectionRow()).toBeVisible({ timeout: 60_000 });
  await expect(connectionRow()).not.toContainText(CONNECTED);

  // Connect from the saved connection by expanding it.
  await connectionRow().click();
  await page.keyboard.press('ArrowRight');
  await expect(connectionRow()).toContainText(CONNECTED, { timeout: 60_000 });
});

test('Playgrounds > run a playground against a TLS/SSL connection', async () => {
  // Show the result in an editor, which is easy to read from the test.
  const previous = updateUserSetting('mdb.useWebViewDataBrowser', false);
  try {
    await createAndRunPlayground(
      electronApp,
      page,
      ["use('e2eTlsDB');", '', "db.items.find({ name: 'tls-secured' });"].join(
        '\n',
      ),
    );

    // The playground runs in the language server worker, which has to get the
    // certificate paths right to reach the TLS-only server.
    await expect(async () => {
      const resultEditorGroup = page.locator('.editor-group-container').filter({
        has: page.locator('.tab .label-name', {
          hasText: /^Playground Result$/,
        }),
      });
      expect(await getEditorText(resultEditorGroup, electronApp)).toContain(
        'tls-secured',
      );
    }).toPass({ timeout: 30_000 });
  } finally {
    updateUserSetting('mdb.useWebViewDataBrowser', previous);
  }
});

test('Launch Shell > connect via SSL', async () => {
  // Launch from the connection's context menu. A mouse click only highlights
  // a menu item here; Enter runs it.
  await connectionRow().click({ button: 'right' });
  await page.getByRole('menuitem', { name: 'Launch MongoDB Shell' }).hover();
  await page.keyboard.press('Enter');

  // The extension asks to confirm the connection before launching.
  await page.getByRole('button', { name: 'Launch Shell' }).click();
  await expect(
    page.getByRole('textbox', { name: /Terminal \d+, MongoDB Shell/ }),
  ).toBeVisible({ timeout: 30_000 });

  // mongosh gets the connection string with the certificate file paths (the
  // Windows recorder's quotes and newline are trimmed; paths are URL-encoded).
  const recorded = (): string =>
    fs.existsSync(fakeMongosh.outFile)
      ? fs.readFileSync(fakeMongosh.outFile, 'utf-8').replace(/"/g, '').trim()
      : '';
  await expect
    .poll(recorded, {
      timeout: 30_000,
      message: 'fake mongosh was never invoked',
    })
    .not.toBe('');
  const params = new URL(recorded()).searchParams;
  // Windows paths are case-insensitive; the file dialog lowercases the drive.
  const normalize = (p: string | null): string | null =>
    p && process.platform === 'win32' ? p.toLowerCase() : p;
  expect(params.get('tls')).toBe('true');
  expect(normalize(params.get('tlsCAFile'))).toBe(
    normalize(path.join(certsDir, 'ca.pem')),
  );
  expect(normalize(params.get('tlsCertificateKeyFile'))).toBe(
    normalize(path.join(certsDir, 'client.pem')),
  );
});

// Failure cases. The form keeps its modal open and reports an error when the
// connection fails. They use the connection string input (a short server
// selection timeout keeps them fast) and run last: a failed connect from the
// form can leave a saved connection behind and drops the active one.
async function expectFormConnectFails(connectionString: string): Promise<void> {
  // Opening the overview again would add a second webview to the open one.
  await closeAllEditors(page);
  await executeCommand(page, 'MongoDB: Open Overview Page');
  const frame = formFrame();
  await frame.getByLabel('Open connection form').click();
  await expect(frame.getByTestId('connection-form-modal')).toBeVisible();

  // The field starts with a default value that `fill` appends to; clear it.
  const input = frame.getByTestId('connectionString');
  await input.click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.press('Backspace');
  await input.fill(connectionString);
  await expect(input).toHaveValue(connectionString);
  await frame.getByRole('button', { name: 'Save & Connect' }).click();

  const error = frame.getByTestId('connection-error-summary');
  await expect(error).toBeVisible({ timeout: 30_000 });
  // The wording differs per OS, so only rule out a malformed connection string.
  await expect(error).not.toContainText(/parse|invalid connection string/i);
  await expect(frame.getByTestId('connection-form-modal')).toBeVisible();
  await expect(
    page
      .locator('.monaco-list-row', { hasText: HOST_PORT })
      .filter({ hasText: CONNECTED }),
  ).toHaveCount(0);

  // The form has no Cancel button; Escape closes the modal.
  await frame.getByTestId('connectionString').press('Escape');
  await expect(frame.getByTestId('connection-form-modal')).toBeHidden();
}

test('Connection form > fails with TLS on but without the CA file', async () => {
  // Start disconnected, so a connected row afterwards would mean the failed
  // attempt connected anyway (the earlier tests left the connection active).
  await executeCommand(page, 'MongoDB: Disconnect');
  // The server certificate is self-signed, so it can't be verified.
  await expectFormConnectFails(
    `mongodb://${HOST_PORT}/?tls=true&serverSelectionTimeoutMS=3000`,
  );
});

test('Connection form > fails without TLS against a TLS-only server', async () => {
  await expectFormConnectFails(
    `mongodb://${HOST_PORT}/?serverSelectionTimeoutMS=3000`,
  );
});
