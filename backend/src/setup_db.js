import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function setup() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  console.log('Connected to MySQL server.');

  await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME};`);
  console.log(`Database ${process.env.DB_NAME} created or already exists.`);

  await connection.changeUser({ database: process.env.DB_NAME });

  const sqlFile = path.join(__dirname, '../database.sql');
  const sql = await fs.readFile(sqlFile, 'utf8');

  // Split by semicolon but be careful with delimiters if they existed
  const statements = sql.split(';').filter(s => s.trim().length > 0);

  for (const statement of statements) {
    try {
      await connection.query(statement);
    } catch (err) {
      console.error('Error executing statement:', statement.substring(0, 100));
      console.error(err.message);
    }
  }

  console.log('Database schema imported successfully.');
  await connection.end();
}

setup().catch(err => {
  console.error('Setup failed:', err);
  process.exit(1);
});
