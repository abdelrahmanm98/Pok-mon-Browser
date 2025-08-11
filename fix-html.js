import fs from 'fs';
import path from 'path';

const htmlPath = path.join(process.cwd(), 'dist/client/index.html');
const assetsDir = path.join(process.cwd(), 'dist/client/assets');

let html = fs.readFileSync(htmlPath, 'utf8');

const files = fs.readdirSync(assetsDir);
const indexFile = files.find(
  (file) => file.startsWith('index-') && file.endsWith('.js')
);

if (indexFile) {
  html = html.replace(
    '/src/framework/entry.browser.tsx',
    `/assets/${indexFile}`
  );

  fs.writeFileSync(htmlPath, html);
} else {
  console.error('❌ Could not find index.js file in assets');
  process.exit(1);
}
