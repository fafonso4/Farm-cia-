const http = require('http');
const url = 'http://localhost:3000/api/debug/env';

const req = http.request(url, { method: 'GET' }, (res) => {
  console.log('STATUS', res.statusCode);
  console.log('HEADERS', res.headers);
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('BODY', body);
  });
});
req.on('error', (err) => {
  console.error('ERR', err.message);
});
req.end();