const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// helper to serve file
function serveFile(res, filePath, contentType, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error('File read error:', err);
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('500 - Internal Server Error');
      return;
    }
    res.statusCode = statusCode;
    res.setHeader('Content-Type', contentType);
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  // requirement #5 log incoming requests
  console.log(req.method, req.url);

  
  const url = req.url.split('?')[0].split('#')[0];

  if (url === '/' || url === '/index' || url === '/index.html') {
    serveFile(res, path.join(__dirname, 'index.html'), 'text/html; charset=utf-8');
    return;
  }

  if (url === '/about' || url === '/about.html') {
    serveFile(res, path.join(__dirname, 'about.html'), 'text/html; charset=utf-8');
    return;
  }

  if (url === '/contact' || url === '/contact.html') {
    serveFile(res, path.join(__dirname, 'contact.html'), 'text/html; charset=utf-8');
    return;
  }

  // bonus styling CSS
  if (url === '/style.css') {
    serveFile(res, path.join(__dirname, 'style.css'), 'text/css; charset=utf-8');
    return;
  }

  // the unknown route 404
  serveFile(res, path.join(__dirname, '404.html'), 'text/html; charset=utf-8', 404);
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
