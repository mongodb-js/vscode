import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const rootDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);

const packageJson: { contributes: { chatSkills?: { path: string }[] } } =
  JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf-8'));

const skillPaths = (packageJson.contributes.chatSkills ?? []).map(
  (skill) => skill.path,
);

if (skillPaths.length === 0) {
  throw new Error('No chatSkills found in package.json.');
}

const missing = skillPaths.filter(
  (skillPath) => !fs.existsSync(path.join(rootDir, skillPath)),
);

if (missing.length > 0) {
  throw new Error(
    `chatSkills paths in package.json do not exist:\n  - ${missing.join('\n  - ')}\n` +
      'Run `git submodule update --init` and then `pnpm run sync-skills`.',
  );
}

console.info(`chatSkills ok: ${skillPaths.length} paths exist.`);
