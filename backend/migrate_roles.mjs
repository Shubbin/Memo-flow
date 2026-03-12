import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const migrate = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    console.log('Updating roles ENUM...');
    await connection.execute(`
      ALTER TABLE users 
      MODIFY COLUMN role ENUM('Staff', 'Lecturer', 'HOD', 'Dean', 'Administrator', 'ICT') DEFAULT 'Staff';
    `);
    console.log('Roles ENUM updated successfully.');
  } catch (err) {
    console.error('Migration failed:', err.message);
  } finally {
    await connection.end();
  }
};

migrate();
