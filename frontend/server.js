const http = require('http');
const path = require('path');
const https = require('https');
const handler = require('serve-handler');

const API_TARGET = (process.env.API_PROXY_TARGET || 'https://diamond-academy-kappa.vercel.app').replace(/\/+$/, '');

function proxyApi(req, res) {
  const targetUrl = new URL(req.url, API_TARGET);
  const client = targetUrl.protocol === 'https:' ? https : http;

  const headers = { ...req.headers };
  headers.host = targetUrl.host;
  delete headers['content-length'];

  const proxyReq = client.request(
    targetUrl,
    { method: req.method, headers },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 502, proxyRes.headers);
      proxyRes.pipe(res);
    }
  );

  proxyReq.on('error', () => {
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'API proxy unavailable' }));
  });

  req.pipe(proxyReq);
}

const server = http.createServer((req, res) => {
  if (req.url && req.url.startsWith('/api')) {
    return proxyApi(req, res);
  }

  return handler(req, res, {
    public: path.join(__dirname, 'build'),
    rewrites: [{ source: '**', destination: '/index.html' }],
  });
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Serving build/ on port ${port}`));
