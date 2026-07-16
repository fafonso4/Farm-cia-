const http = require('http');
const { URL } = require('url');

const urls = [
  'http://127.0.0.1:3000/api/debug/env',
  'http://127.0.0.1:3000/api/auth/login',
];

const payload = JSON.stringify({ email: 'admin@nhovax.com', password: 'Admin@NhovaX2024' });

function request(url, options = {}) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const req = http.request(
      {
        hostname: parsed.hostname,
        port: parsed.port,
        path: parsed.pathname + parsed.search,
        method: options.method || 'GET',
        headers: options.headers,
        timeout: 5000,
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          resolve({ statusCode: res.statusCode, headers: res.headers, body });
        });
      }
    );
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy(new Error('timeout'));
    });
    if (options.body) {
      req.write(options.body);
    }
    req.end();
  });
}

(async () => {
  for (const url of urls) {
    try {
      console.log(`REQUEST ${url}`);
      const isLogin = url.includes('/auth/login');
      const res = await request(url, {
        method: isLogin ? 'POST' : 'GET',
        headers: isLogin
          ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
          : undefined,
        body: isLogin ? payload : undefined,
      });
      console.log('STATUS', res.statusCode);
      console.log('HEADERS', JSON.stringify(res.headers, null, 2));
      console.log('BODY', res.body.slice(0, 2000));
    } catch (err) {
      console.error('ERROR', err.message || err);
    }
    console.log('---');
  }
})();