const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

(async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  try {
    await client.connect();
    const tables = ['admin_audit_logs','marketplace_items','paid_features','user_feature_access'];
    for (const t of tables) {
      const exists = await client.query('SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = $1 AND table_name = $2)', ['public', t]);
      console.log(t, exists.rows[0].exists);
      if (exists.rows[0].exists) {
        const cols = await client.query('SELECT column_name, data_type FROM information_schema.columns WHERE table_schema = $1 AND table_name = $2 ORDER BY ordinal_position', ['public', t]);
        console.log(JSON.stringify(cols.rows, null, 2));
      }
    }
  } catch (error) {
    console.error(error);
    process.exit(1);
  } finally {
    await client.end();
  }
})();
