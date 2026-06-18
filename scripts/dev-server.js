import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const safePath = normalize(url.pathname === '/' ? '/index.html' : url.pathname).replace(/^\.\.(\/|\\|$)/, '');
    const file = await readFile(join(process.cwd(), safePath));
    res.writeHead(200, { 'content-type': types[extname(safePath)] || 'application/octet-stream' });
    res.end(file);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
});
server.listen(process.env.PORT || 5173, () => console.log(`Queuer running on http://localhost:${process.env.PORT || 5173}`));
