const { Client } = require('pg');
(async () => {
  const url = process.env.DATABASE_URL || 'postgresql://nhovax_user:nhovax_password_secure_2024@127.0.0.1:5432/nhovax';
  const client = new Client({ connectionString: url });
  try {
    await client.connect();
    await client.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS cover_url TEXT;');
    console.log('ALTER_OK');
  } catch (e) {
    console.error('ERR', e);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
})();