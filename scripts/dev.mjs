import fs from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const backendDir = path.join(root, 'backend');
const frontendDir = path.join(root, 'frontend');
const viteCli = path.join(frontendDir, 'node_modules', 'vite', 'bin', 'vite.js');
const backendExpressDir = path.join(backendDir, 'node_modules', 'express');

if (!fs.existsSync(viteCli) || !fs.existsSync(backendExpressDir)) {
  console.error('[Error] Dependencies are missing in frontend/ or backend/.');
  console.error('Run this first from the repository root:');
  console.error('  npm run install:all');
  process.exit(1);
}

// Invoke node directly without shell: true so spaces in "D:\TAMIL PORTFOLIO" never split arguments.
const backend = spawn(process.execPath, [path.join(backendDir, 'index.js')], {
  cwd: backendDir,
  stdio: 'inherit',
});

const frontend = spawn(process.execPath, [viteCli], {
  cwd: frontendDir,
  stdio: 'inherit',
});

const shutdown = (code = 0) => {
  if (!backend.killed) backend.kill();
  if (!frontend.killed) frontend.kill();
  process.exit(code);
};

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

backend.on('exit', (code) => {
  if (code && code !== 0) {
    console.error(`[Backend] exited with code ${code}`);
  }
});

frontend.on('exit', (code) => {
  if (!backend.killed) backend.kill();
  process.exit(code ?? 0);
});
