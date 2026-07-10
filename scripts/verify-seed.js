const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

(async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  try {
    await client.connect();
    const paid = await client.query('SELECT count(*) FROM paid_features');
    const market = await client.query('SELECT count(*) FROM marketplace_items');
    const existsPayment = await client.query("SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema='public' AND table_name='payment_records') as exists");
    const existsAccess = await client.query("SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema='public' AND table_name='user_feature_access') as exists");
    console.log({ paid: paid.rows[0], market: market.rows[0], paymentRecords: existsPayment.rows[0], userFeatureAccess: existsAccess.rows[0] });
  } catch (e) {
    console.error(e);
    process.exit(1);
  } finally {
    await client.end();
  }
})();
