const { Client } = require('pg');
(async () => {
  const url = process.env.DATABASE_URL || 'postgresql://nhovax_user:nhovax_password_secure_2024@127.0.0.1:5432/nhovax';
  const client = new Client({ connectionString: url });
  try {
    await client.connect();
    const res = await client.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name='users' ORDER BY ordinal_position");
    console.log('COLUMNS:', res.rows.map(r => `${r.column_name} (${r.data_type})`).join(', '));
  } catch (e) {
    console.error('ERR', e);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
})();