const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

(async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  try {
    await client.connect();
    const result = await client.query(`
      SELECT c.relname AS table_name,
             n.nspname AS schema_name,
             pg_get_userbyid(c.relowner) AS owner
      FROM pg_class c
      JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE c.relkind = 'r'
        AND n.nspname NOT IN ('pg_catalog','information_schema')
      ORDER BY c.relname;
    `);
    console.log('table owners:', JSON.stringify(result.rows, null, 2));
    const user = await client.query('SELECT current_user, session_user');
    console.log('current user:', JSON.stringify(user.rows[0], null, 2));
  } catch (error) {
    console.error(error);
    process.exit(1);
  } finally {
    await client.end();
  }
})();
