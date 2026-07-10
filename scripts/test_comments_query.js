const fs = require('fs');
const { Client } = require('pg');

async function main() {
  const cfg = JSON.parse(fs.readFileSync('drizzle.config.json', 'utf8'));
  const url = process.env.DATABASE_URL || (cfg.dbCredentials && cfg.dbCredentials.url);
  if (!url) {
    console.error('No DB URL');
    process.exit(1);
  }

  const client = new Client({ connectionString: url });
  await client.connect();
  try {
    const postId = 5;
    const limit = 3;
    const offset = 0;
    const res = await client.query(
      `SELECT c.id, c.content, c.created_at, u.id as user_id, u.name, u.username, u.avatar
       FROM comments c JOIN users u ON c.user_id = u.id
       WHERE c.post_id = $1
       ORDER BY c.created_at DESC
       LIMIT $2 OFFSET $3`,
      [postId, limit, offset]
    );
    console.log('rows:', res.rows);
  } catch (err) {
    console.error('SQL error:', err);
  } finally {
    await client.end();
  }
}

main();
