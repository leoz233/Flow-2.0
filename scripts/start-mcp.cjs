// Keep stdout reserved for MCP's JSON-RPC protocol.
const { existsSync } = require('node:fs');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '..');
if (!existsSync(path.join(root, 'dist', 'index.js'))) {
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  for (const args of [['ci'], ['run', 'build']]) {
    const result = spawnSync(npm, args, { cwd: root, stdio: ['ignore', 'ignore', 'inherit'], shell: process.platform === 'win32' });
    if (result.error || result.status !== 0) {
      console.error('Flow MCP setup failed:', result.error?.message ?? `npm exited with status ${result.status}`);
      process.exit(result.status || 1);
    }
  }
}
import(pathToFileURL(path.join(root, 'dist', 'index.js')).href).catch(error => { console.error(error); process.exit(1); });
