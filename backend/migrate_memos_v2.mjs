import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

async function migrate() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'memoflow_db'
  });

  try {
    console.log('Starting migration: Adding event_date to memos...');
    await connection.execute('ALTER TABLE memos ADD COLUMN event_date DATETIME AFTER attachments');
    console.log('Migration successful!');
  } catch (err) {
    if (err.code === 'ER_DUP_COLUMN_NAME') {
      console.log('Column event_date already exists.');
    } else {
      console.error('Migration failed:', err.message);
    }
  } finally {
    await connection.end();
  }
}

migrate();
