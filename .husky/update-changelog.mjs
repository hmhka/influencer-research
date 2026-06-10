import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

try {
  execSync('npx standard-version --skip.bump --skip.tag --skip.commit', {
    cwd: root,
    stdio: 'pipe',
  });
  execSync('git add CHANGELOG.md', { cwd: root, stdio: 'pipe' });
} catch {
  // no commits yet or no changes — silently skip
}
