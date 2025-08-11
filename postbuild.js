import { existsSync, mkdirSync, copyFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const distDir = join(__dirname, 'dist');
if (!existsSync(distDir)) {
  mkdirSync(distDir, { recursive: true });
}

const paths = ['dist/client', 'dist/rsc', 'dist/ssr'];

paths.forEach((path) => {
  const fullPath = join(__dirname, path);
  if (existsSync(fullPath)) {
    console.log(`${path} - exists`);
  } else {
    console.log(`${path} - missing`);
  }
});
