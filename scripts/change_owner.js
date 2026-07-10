const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

async function main() {
  const cfgPath = path.resolve(__dirname, '..', 'drizzle.config.json');
  let cfg;
  try {
    cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  } catch (err) {
    console.error('Failed to read drizzle.config.json:', err.message);
    process.exit(1);
  }

  const url = (process.env.DATABASE_URL || (cfg.dbCredentials && cfg.dbCredentials.url));
  if (!url) {
    console.error('No database URL found. Set DATABASE_URL or ensure drizzle.config.json has dbCredentials.url');
    process.exit(1);
  }

  const targetOwner = process.env.TARGET_OWNER || 'nhovax_user';

  const client = new Client({ connectionString: url });
  try {
    await client.connect();

    console.log('Connected to database. Fetching public tables...');
    const tablesRes = await client.query("SELECT tablename FROM pg_tables WHERE schemaname='public';");
    for (const row of tablesRes.rows) {
      const t = row.tablename;
      const q = `ALTER TABLE public."${t}" OWNER TO ${targetOwner};`;
      try {
        await client.query(q);
        console.log('Changed owner of table', t);
      } catch (err) {
        console.error('Failed to change owner for table', t, err.message);
      }
    }

    console.log('Fetching public sequences...');
    const seqRes = await client.query("SELECT sequencename FROM pg_sequences WHERE schemaname='public';");
    for (const row of seqRes.rows) {
      const s = row.sequencename;
      const q = `ALTER SEQUENCE public."${s}" OWNER TO ${targetOwner};`;
      try {
        await client.query(q);
        console.log('Changed owner of sequence', s);
      } catch (err) {
        console.error('Failed to change owner for sequence', s, err.message);
      }
    }

    console.log('Done.');
    await client.end();
    process.exit(0);
  } catch (err) {
    console.error('Error running script:', err.message);
    try { await client.end(); } catch (e) {}
    process.exit(1);
  }
}

main();
