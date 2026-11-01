const { Client } = require('@neondatabase/serverless');
const fs = require('fs');
const path = require('path');

// Read DATABASE_URL from .env.local
const envFile = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf-8');
let databaseUrl = '';
for (const line of envFile.split('\n')) {
  if (line.startsWith('DATABASE_URL=')) {
    databaseUrl = line.replace('DATABASE_URL=', '').trim();
    break;
  }
}

if (!databaseUrl) {
  console.error('❌ DATABASE_URL not found in .env.local');
  process.exit(1);
}

const files = [
  'otp_migration.sql',
  'phase5_enterprise_schema.sql',
  'master_fix_migration.sql',
  'digital_saarthi_setup.sql',
  'govt_crm_setup.sql',
  'saarthi_xpress_migration.sql',
  'slack_pm_migration.sql',
  'staff_workspace_migration.sql',
  'campus_saarthi_v2.sql',
  'setup_hr_tables.sql',
  'fix_ops_tables.sql',
  'fix_all_panels.sql',
  'about_services_migration.sql',
  'blueprint_completion_setup.sql',
];

async function run() {
  const client = new Client(databaseUrl);
  await client.connect();
  console.log(' Connected to Neon PostgreSQL!');

  for (const file of files) {
    const filePath = path.join(__dirname, '..', file);
    if (!fs.existsSync(filePath)) {
      console.log(`⚠️  Skipping missing file: ${file}`);
      continue;
    }
    const sql = fs.readFileSync(filePath, 'utf-8');
    try {
      console.log(`⏳ Applying ${file}...`);
      await client.query(sql);
      console.log(`✅ Applied ${file}`);
    } catch (err) {
      console.warn(`⚠️  Notice in ${file}: ${err.message}`);
    }
  }

  const res = await client.query(`
    SELECT table_name 
    FROM information_schema.tables 
    WHERE table_schema = 'public' 
    ORDER BY table_name;
  `);

  console.log(`\n Total Tables in Neon: ${res.rows.length}`);
  console.log(res.rows.map(r => r.table_name).join(', '));

  await client.end();
}

run().catch(console.error);

