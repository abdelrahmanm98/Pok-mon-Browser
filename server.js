import fs from 'node:fs/promises';
import express from 'express';
import path from 'path';

const isProduction = process.env.NODE_ENV === 'production';
const port = process.env.PORT || 5173;

const app = express();

if (isProduction) {
  const compression = (await import('compression')).default;
  const sirv = (await import('sirv')).default;
  app.use(compression());
  app.use('/', sirv('./dist/client', { extensions: [] }));

  const templateHtml = await fs.readFile('./dist/client/index.html', 'utf-8');

  app.get('*', async (req, res) => {
    try {
      const render = (await import('./dist/server/entry-server.js')).render;
      const rendered = await render(req.originalUrl);

      const html = templateHtml
        .replace(`<!--app-head-->`, rendered.head ?? '')
        .replace(`<!--app-html-->`, rendered.html ?? '');

      res.status(200).set({ 'Content-Type': 'text/html' }).send(html);
    } catch (e) {
      console.log(e.stack);
      res.status(500).end(e.stack);
    }
  });
} else {
  app.use(express.static('.'));

  app.get('*', async (req, res) => {
    try {
      const template = await fs.readFile('./index.html', 'utf-8');
      res.status(200).set({ 'Content-Type': 'text/html' }).send(template);
    } catch (e) {
      console.log(e.stack);
      res.status(500).end(e.stack);
    }
  });
}

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
