const { Client } = require('pg');
const fs = require('fs');
require('dotenv').config({ path: '.env.local' });

const sql = async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();

  try {
    // Insert some paid features
    await client.query(`INSERT INTO paid_features (key, name, description, price, currency) VALUES
      ('priority_promotion', 'Promoção Prioritária', 'Destaque dos seus posts na secção principal por 7 dias', '9.99', 'USD'),
      ('advanced_stats', 'Estatísticas Avançadas', 'Acesso a métricas detalhadas e relatórios exportáveis', '14.99', 'USD')
    ON CONFLICT (key) DO NOTHING;`);

    // Insert marketplace items that map to the feature keys
    await client.query(`INSERT INTO marketplace_items (title, slug, description, price, currency) VALUES
      ('Promoção Prioritária (7 dias)', 'priority_promotion', 'Destaque dos seus posts por 7 dias', '9.99', 'USD'),
      ('Estatísticas Avançadas (1 mês)', 'advanced_stats', 'Acesso a estatísticas avançadas por 1 mês', '14.99', 'USD')
    ON CONFLICT (slug) DO NOTHING;`);

    console.log('Seed executed');
  } catch (err) {
    console.error('Seed failed', err);
  } finally {
    await client.end();
  }
};

sql();
