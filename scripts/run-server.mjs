import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const mode = process.argv[2];
if (mode !== 'development' && mode !== 'production') {
  console.error('Runtime mode must be development or production.');
  process.exit(1);
}

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const env = {
  ...process.env,
  TAV_RUNTIME_MODE: mode,
  NODE_ENV: mode === 'production' ? 'production' : 'development',
};

const child = spawn(process.execPath, mode === 'development' ? ['--import', 'tsx', '--watch', 'server.ts'] : ['server.ts'], {
  cwd: rootDir,
  env,
  stdio: 'inherit',
  windowsHide: true,
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.exitCode = 1;
  } else {
    process.exitCode = code ?? 1;
  }
});
