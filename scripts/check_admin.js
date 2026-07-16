const { Client } = require('pg');
const url = process.env.DATABASE_URL || 'postgresql://nhovax_user:nhovax_password_secure_2024@127.0.0.1:5432/nhovax';
(async () => {
  const client = new Client({ connectionString: url });
  try {
    await client.connect();
    const res = await client.query("select id, email, name, role from users where email=$1", ['admin@nhovax.com']);
    console.log(JSON.stringify(res.rows, null, 2));
  } catch (e) {
    console.error('ERROR', e);
    process.exit(1);
  } finally {
    await client.end();
  }
})();
