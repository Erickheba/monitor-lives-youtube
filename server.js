// Servidor local simples para testar o app: node server.js  →  http://localhost:5173
const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = process.env.PORT || 5173;

http.createServer((req, res) => {
  fs.readFile(path.join(__dirname, 'index.html'), (err, buf) => {
    if (err) { res.writeHead(500); return res.end('erro'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(buf);
  });
}).listen(PORT, () => console.log(`Monitor de Lives em http://localhost:${PORT}`));
