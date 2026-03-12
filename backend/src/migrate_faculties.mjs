// Migration script: adds faculties table and faculty_id to departments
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

// 1. Create faculties table
await run(`
  CREATE TABLE IF NOT EXISTS faculties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) UNIQUE NOT NULL,
    short_name VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`, 'Create faculties table');

// 2. Seed faculties
const faculties = [
  ['College of Agriculture', 'COLAG'],
  ['College of Applied Social Sciences', 'CASS'],
  ['College of Basic Sciences', 'CBS'],
  ['College of Engineering & Technology', 'COET'],
  ['College of Environmental Design & Technology', 'CEDT'],
  ['University Administration', 'ADMIN'],
];
for (const [name, short_name] of faculties) {
  await run(`INSERT IGNORE INTO faculties (name, short_name) VALUES (${connection.escape(name)}, ${connection.escape(short_name)})`, `Seed faculty: ${short_name}`);
}

// 3. Add faculty_id column to departments (if not exists)
await run(`ALTER TABLE departments ADD COLUMN IF NOT EXISTS faculty_id INT`, 'Add faculty_id to departments');
await run(`ALTER TABLE departments ADD CONSTRAINT IF NOT EXISTS fk_dept_faculty FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE SET NULL`, 'Add FK constraint');

// 4. Seed all LASUSTECH departments with faculty links
const depts = [
  // COLAG
  ['Agricultural Economics & Farm Management', 'COLAG'],
  ['Agricultural Extension & Rural Development', 'COLAG'],
  ['Animal Breeding & Genetics', 'COLAG'],
  ['Animal Production', 'COLAG'],
  ['Aquaculture & Fisheries Management', 'COLAG'],
  ['Crop Production', 'COLAG'],
  ['Crop Protection', 'COLAG'],
  ['Horticulture & Landscape Management', 'COLAG'],
  // CASS
  ['Accounting', 'CASS'],
  ['Actuarial Science', 'CASS'],
  ['Banking & Finance', 'CASS'],
  ['Business Administration', 'CASS'],
  ['Economic Science', 'CASS'],
  ['Insurance', 'CASS'],
  ['Mass Communication', 'CASS'],
  ['Marketing', 'CASS'],
  ['Office & Information Technology', 'CASS'],
  ['Tourism & Hospitality Management', 'CASS'],
  // CBS
  ['Biochemistry', 'CBS'],
  ['Botany', 'CBS'],
  ['Chemistry', 'CBS'],
  ['Computer Science', 'CBS'],
  ['Industrial Chemistry', 'CBS'],
  ['Industrial Mathematics', 'CBS'],
  ['Mathematics', 'CBS'],
  ['Microbiology', 'CBS'],
  ['Physics with Electronics', 'CBS'],
  ['Zoology', 'CBS'],
  // COET
  ['Agricultural Engineering', 'COET'],
  ['Biotechnology & Food Technology', 'COET'],
  ['Chemical Engineering', 'COET'],
  ['Civil & Construction Engineering', 'COET'],
  ['Computer Application Technology', 'COET'],
  ['Computer Engineering', 'COET'],
  ['Electrical & Electronics Engineering', 'COET'],
  ['Mechanical Engineering', 'COET'],
  ['Mechatronics Engineering', 'COET'],
  // CEDT
  ['Architecture', 'CEDT'],
  ['Arts & Industrial Design', 'CEDT'],
  ['Building Technology', 'CEDT'],
  ['Estate Management & Valuation', 'CEDT'],
  ['Quantity Surveying', 'CEDT'],
  ['Urban & Regional Planning', 'CEDT'],
  // ADMIN
  ['Administration', 'ADMIN'],
  ['Academic Affairs', 'ADMIN'],
  ['Student Affairs', 'ADMIN'],
  ['Finance & Accounts', 'ADMIN'],
  ['Human Resources', 'ADMIN'],
  ['Library Services', 'ADMIN'],
];

for (const [name, short_name] of depts) {
  await run(`
    INSERT INTO departments (name, faculty_id)
    VALUES (${connection.escape(name)}, (SELECT id FROM faculties WHERE short_name = ${connection.escape(short_name)}))
    ON DUPLICATE KEY UPDATE faculty_id = VALUES(faculty_id)
  `, `Upsert dept: ${name}`);
}

// 5. Update old admin departments to link to ADMIN faculty
const adminDepts = ['Administration', 'Academic Affairs', 'Student Affairs', 'Finance & Accounts', 'Human Resources', 'Library Services', 'Finance'];
for (const name of adminDepts) {
  await run(`
    UPDATE departments SET faculty_id = (SELECT id FROM faculties WHERE short_name = 'ADMIN')
    WHERE name = ${connection.escape(name)} AND (faculty_id IS NULL OR TRUE)
  `, `Link ${name} to ADMIN`);
}

await connection.end();
console.log('\n✅ Migration complete!');
