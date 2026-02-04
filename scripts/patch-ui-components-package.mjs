import fs from 'node:fs';
import path from 'node:path';

const workspaceRoot = process.cwd();
const distPackageJsonPath = path.join(workspaceRoot, 'dist', 'ui-components', 'package.json');

if (!fs.existsSync(distPackageJsonPath)) {
  console.error(`Could not find ${distPackageJsonPath}. Did you run ng build ui-components first?`);
  process.exit(1);
}

const raw = fs.readFileSync(distPackageJsonPath, 'utf8');
const pkg = JSON.parse(raw);

pkg.exports ??= {};

// Allow consumers to import CSS tokens via:
//   @import '@kaioid/ui-components/styles/tokens.css';
// Angular/esbuild respects package.json "exports", so we must explicitly expose this path.
if (!pkg.exports['./styles/*']) {
  pkg.exports['./styles/*'] = {
    default: './styles/*'
  };
}

// Also expose the folder itself for tools that don't use pattern matching.
if (!pkg.exports['./styles']) {
  pkg.exports['./styles'] = {
    default: './styles'
  };
}

fs.writeFileSync(distPackageJsonPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
console.log('Patched ui-components dist package.json exports for styles.');
