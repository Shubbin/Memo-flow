import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen', 'Oluwaseun', 'Adekunde', 'Folashade', 'Babatunde', 'Olumide', 'Chioma', 'Nneka', 'Emeka', 'Abubakar', 'Fatima'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Okonkwo', 'Balogun', 'Adeyemi', 'Ibrahim', 'Olatunji', 'Eze', 'Opara', 'Bello', 'Yusuf', 'Danjuma'];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const seed = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    console.log('Seeding users with faculty matching and official domain @lasustech.edu.ng...');
    
    // Clear existing users except the main admin
    await connection.execute('DELETE FROM users WHERE email NOT IN ("admin@memoflow.com")');

    const [faculties] = await connection.execute('SELECT * FROM faculties');
    const [departments] = await connection.execute('SELECT * FROM departments');

    const salt = await bcrypt.genSalt(10);
    const commonPassword = 'password123';
    const hashedPass = await bcrypt.hash(commonPassword, salt);

    let systemUsersMd = '# MemoFlow System Users - Credentials\n\n';
    systemUsersMd += 'This file contains credentials for all seeded users. **All passwords: password123**\n\n';

    // 1. Assign Deans for each Faculty
    for (const faculty of faculties) {
      const name = `${getRandom(firstNames)} ${getRandom(lastNames)}`;
      const facultySlug = faculty.short_name.toLowerCase();
      const email = `dean.${facultySlug}@lasustech.edu.ng`;
      
      await connection.execute(
        'INSERT INTO users (name, email, password, role, department, faculty_id) VALUES (?, ?, ?, ?, ?, ?)',
        [name, email, hashedPass, 'Dean', 'Administration', faculty.id]
      );
      
      systemUsersMd += `### Faculty: ${faculty.name} (${faculty.short_name})\n`;
      systemUsersMd += `| Role | Name | Email | Dept |\n`;
      systemUsersMd += `| :--- | :--- | :--- | :--- |\n`;
      systemUsersMd += `| **Dean** | ${name} | ${email} | Administration |\n`;
    }

    // 2. Seed 10 users per Department
    for (const dept of departments) {
      const faculty = faculties.find(f => f.id === dept.faculty_id);
      systemUsersMd += `\n#### Department: ${dept.name} (${faculty ? faculty.short_name : 'No Faculty'})\n`;
      systemUsersMd += `| Role | Name | Email |\n`;
      systemUsersMd += `| :--- | :--- | :--- |\n`;

      for (let i = 0; i < 10; i++) {
        let role = 'Lecturer';
        if (i === 0) role = 'HOD';
        else if (i === 1) role = 'Staff';
        else if (i > 7 && dept.name === 'Administration') role = 'ICT';

        const firstName = getRandom(firstNames);
        const lastName = getRandom(lastNames);
        const fullName = `${firstName} ${lastName}`;
        
        const deptSlug = dept.name.toLowerCase().replace(/[^a-z0-9]/g, '').substring(0, 5);
        const nameSlug = `${firstName.toLowerCase()}.${lastName.toLowerCase()}`.replace(/[^a-z0-9]/g, '');
        const email = `${nameSlug}.${deptSlug}${i}@lasustech.edu.ng`;

        await connection.execute(
          'INSERT INTO users (name, email, password, role, department, faculty_id) VALUES (?, ?, ?, ?, ?, ?)',
          [fullName, email, hashedPass, role, dept.name, dept.faculty_id]
        );

        systemUsersMd += `| ${role} | ${fullName} | ${email} |\n`;
      }
    }

    const rootPath = path.join(__dirname, '..');
    fs.writeFileSync(path.join(rootPath, 'system_users.md'), systemUsersMd);
    console.log('Seeding complete! system_users.md updated with faculty tracking.');

  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    await connection.end();
  }
};

seed();
