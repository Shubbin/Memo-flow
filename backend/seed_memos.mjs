import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const memoTemplates = [
  { title: "Upcoming Faculty Seminar", content: "We are pleased to announce a seminar on recent advancements in our field. All staff and students are encouraged to attend. Date: Next Friday, Venue: Main Hall." },
  { title: "Review of Curriculum Standards", content: "The department will be conducting a thorough review of current curriculum standards to ensure we are aligned with national benchmarks. Faculty input is required by end of month." },
  { title: "Student Advising Week", content: "Next week is designated as Student Advising Week. All lecturers should ensure they are available in their offices during posted hours to assist students with course selection." },
  { title: "New Lab Equipment Arrival", content: "Exciting news! The department has received new state-of-the-art equipment for our laboratories. Orientation sessions for staff will begin on Monday." },
  { title: "End of Month Staff Meeting", content: "A mandatory staff meeting is scheduled for the last Thursday of the month. We will discuss departmental performance and upcoming academic events." },
  { title: "Research Grant Application Deadline", content: "Reminder: Applications for the University Research Grant are due by the 15th of next month. Please ensure all proposals are submitted to the HOD's office." },
  { title: "Campus Cleaning Exercise", content: "In line with university policy, there will be a general cleaning exercise in our department block this Saturday. All staff are requested to participate." },
  { title: "Examination Timetable Draft", content: "The first draft of the semester examination timetable is now available for review. Please check your assigned slots and report any clashes immediately." }
];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const seedMemos = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    console.log('Generating 5 professional memos per department...');
    
    // Clear existing memos
    await connection.execute('DELETE FROM memos');

    const [departments] = await connection.execute('SELECT * FROM departments');
    const [users] = await connection.execute('SELECT id, role, department FROM users WHERE role IN ("HOD", "Lecturer")');

    for (const dept of departments) {
      const deptStaff = users.filter(u => u.department === dept.name);
      
      if (deptStaff.length === 0) {
        console.warn(`No staff found for department: ${dept.name}, skipping...`);
        continue;
      }

      for (let i = 0; i < 5; i++) {
        const template = getRandom(memoTemplates);
        const author = getRandom(deptStaff);
        const priority = getRandom(['Low', 'Medium', 'High']);
        const visibility = getRandom(['Public', 'Internal']);
        
        // Generate a date within the last 30 days
        const daysAgo = Math.floor(Math.random() * 30);
        const date = new Date();
        date.setDate(date.getDate() - daysAgo);
        date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

        await connection.execute(
          'INSERT INTO memos (title, content, author_id, department, priority, visibility, created_at, attachments) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [
            `${template.title} - ${dept.name}`,
            template.content,
            author.id,
            dept.name,
            priority,
            visibility,
            date,
            '[]'
          ]
        );
      }
    }

    console.log('Seeding complete! 5 memos per department created.');

  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    await connection.end();
  }
};

seedMemos();
