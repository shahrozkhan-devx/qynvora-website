import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDirectory = path.join(rootDirectory, 'dist');
const publicDirectory = path.join(rootDirectory, 'public');

if (!fs.existsSync(path.join(buildDirectory, 'index.html'))) {
  throw new Error('Vite build output is missing dist/index.html.');
}

fs.cpSync(buildDirectory, publicDirectory, { recursive: true, force: true });
