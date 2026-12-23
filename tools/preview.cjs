// Run with node tools/preview.cjs from the repository.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const types = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
    '.md': 'text/plain; charset=utf-8', '.json': 'application/json',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.gif': 'image/gif',
    '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'
};
http.createServer((req, res) => {
    let url = req.url.split('?')[0];
    if (url === '/') url = '/index.html';
    const type = types[path.extname(url)];
    if (!type || !/^\/(index\.html|(?:css|js|notes|images|favicon_io)\/[\w./-]+)$/.test(url)
        || url.includes('..') || url.includes('/.')) {
        res.writeHead(404).end();
        return;
    }
    fs.readFile(path.join(root, url), (err, bytes) => {
        if (err) res.writeHead(404).end();
        else res.writeHead(200, { 'Content-Type': type }).end(bytes);
    });
}).listen(4173, '127.0.0.1', () => console.log('http://127.0.0.1:4173/notes/notes.html'));
