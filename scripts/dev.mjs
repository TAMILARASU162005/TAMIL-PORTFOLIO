import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const backendDir = path.join(root, 'backend');
const frontendDir = path.join(root, 'frontend');
const viteCli = path.join(frontendDir, 'node_modules', 'vite', 'bin', 'vite.js');

// Invoke node directly without shell: true so spaces in "D:\TAMIL PORTFOLIO" never split arguments.
const backend = spawn(process.execPath, [path.join(backendDir, 'index.js')], {
  cwd: backendDir,
  stdio: 'inherit',
});

const frontend = spawn(process.execPath, [viteCli], {
  cwd: frontendDir,
  stdio: 'inherit',
});

const shutdown = () => {
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

backend.on('exit', (code) => {
  if (code && code !== 0) {
    console.error(`[Backend] exited with code ${code}`);
  }
});

frontend.on('exit', (code) => {
  backend.kill();
  process.exit(code ?? 0);
});
