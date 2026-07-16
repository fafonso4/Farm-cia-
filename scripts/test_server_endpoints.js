const urls = [
  'http://127.0.0.1:3000/api/debug/env',
  'http://127.0.0.1:3000/api/auth/login',
];

(async () => {
  for (const url of urls) {
    try {
      console.log(`REQUEST ${url}`);
      const init = url.endsWith('/auth/login')
        ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@nhovax.com', password: 'Admin@NhovaX2024' }) }
        : { method: 'GET' };
      const res = await fetch(url, init);
      console.log('STATUS', res.status);
      console.log('HEADERS');
      for (const [key, value] of res.headers.entries()) {
        console.log(`${key}: ${value}`);
      }
      const text = await res.text();
      console.log('BODY', text.slice(0, 500));
      console.log('---');
    } catch (err) {
      console.error(`ERROR ${url}:`, err);
    }
  }
})();