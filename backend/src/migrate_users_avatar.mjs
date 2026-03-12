// Migration script: adds avatar_url and faculty_id to users table
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../.env') });

const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

console.log('Connected.');

const run = async (sql, label) => {
  try {
    await connection.query(sql);
    console.log('✓', label);
  } catch (err) {
    console.log('⚠', label, '—', err.message);
  }
};

// 1. Add avatar_url column to users (if not exists)
await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url VARCHAR(255)`, 'Add avatar_url to users');

// 2. Add faculty_id column to users (if not exists)
await run(`ALTER TABLE users ADD COLUMN IF NOT EXISTS faculty_id INT`, 'Add faculty_id to users');

// 3. Add FK constraint for faculty_id
await run(`ALTER TABLE users ADD CONSTRAINT IF NOT EXISTS fk_user_faculty FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE SET NULL`, 'Add FK constraint to users');

// 4. Backfill faculty_id for users based on their department
await run(`
  UPDATE users u
  JOIN departments d ON u.department = d.name
  SET u.faculty_id = d.faculty_id
  WHERE u.faculty_id IS NULL
`, 'Backfill faculty_id for existing users');

await connection.end();
console.log('\n✅ User enhancement migration complete!');
