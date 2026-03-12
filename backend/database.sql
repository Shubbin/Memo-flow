CREATE DATABASE IF NOT EXISTS memoflow_db;
USE memoflow_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('Staff', 'Lecturer', 'HOD', 'Dean', 'Administrator', 'ICT') DEFAULT 'Staff',
  department VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS faculties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) UNIQUE NOT NULL,
  short_name VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) UNIQUE NOT NULL,
  faculty_id INT,
  head VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS memos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author_id INT,
  department VARCHAR(100) NOT NULL,
  priority ENUM('Low', 'Medium', 'High') DEFAULT 'Medium',
  visibility ENUM('Draft', 'Internal', 'Public') DEFAULT 'Internal',
  attachments JSON,
  event_date DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author_id INT,
  preview TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  message TEXT NOT NULL,
  type ENUM('info', 'warning', 'success', 'error') DEFAULT 'info',
  is_read TINYINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS activity_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Seed Initial Users (passwords: admin123, staff123)
INSERT IGNORE INTO users (name, email, password, role, department) 
VALUES 
('Admin User', 'admin@memoflow.com', '$2b$10$3qqsg4wf2mf10x8AQ5OTVeiXqQwMVbRig9eHmAglBfq5YMWQE8moS', 'Administrator', 'Administration'),
('Staff User', 'staff@memoflow.com', '$2b$10$nFEsVD5evjy7x8j8dDxC4OZYpoeEGtO0Al398iTysa0rI5eEdruYa', 'Staff', 'Computer Science');

-- Seed LASUSTECH Faculties (Colleges)
INSERT IGNORE INTO faculties (name, short_name) VALUES
('College of Agriculture', 'COLAG'),
('College of Applied Social Sciences', 'CASS'),
('College of Basic Sciences', 'CBS'),
('College of Engineering & Technology', 'COET'),
('College of Environmental Design & Technology', 'CEDT'),
('University Administration', 'ADMIN');

-- Seed LASUSTECH Departments (linked to faculties)
-- College of Agriculture
INSERT IGNORE INTO departments (name, faculty_id) VALUES
('Agricultural Economics & Farm Management', (SELECT id FROM faculties WHERE short_name='COLAG')),
('Agricultural Extension & Rural Development', (SELECT id FROM faculties WHERE short_name='COLAG')),
('Animal Breeding & Genetics', (SELECT id FROM faculties WHERE short_name='COLAG')),
('Animal Production', (SELECT id FROM faculties WHERE short_name='COLAG')),
('Aquaculture & Fisheries Management', (SELECT id FROM faculties WHERE short_name='COLAG')),
('Crop Production', (SELECT id FROM faculties WHERE short_name='COLAG')),
('Crop Protection', (SELECT id FROM faculties WHERE short_name='COLAG')),
('Horticulture & Landscape Management', (SELECT id FROM faculties WHERE short_name='COLAG'));

-- College of Applied Social Sciences
INSERT IGNORE INTO departments (name, faculty_id) VALUES
('Accounting', (SELECT id FROM faculties WHERE short_name='CASS')),
('Actuarial Science', (SELECT id FROM faculties WHERE short_name='CASS')),
('Banking & Finance', (SELECT id FROM faculties WHERE short_name='CASS')),
('Business Administration', (SELECT id FROM faculties WHERE short_name='CASS')),
('Economic Science', (SELECT id FROM faculties WHERE short_name='CASS')),
('Insurance', (SELECT id FROM faculties WHERE short_name='CASS')),
('Mass Communication', (SELECT id FROM faculties WHERE short_name='CASS')),
('Marketing', (SELECT id FROM faculties WHERE short_name='CASS')),
('Office & Information Technology', (SELECT id FROM faculties WHERE short_name='CASS')),
('Tourism & Hospitality Management', (SELECT id FROM faculties WHERE short_name='CASS'));

-- College of Basic Sciences
INSERT IGNORE INTO departments (name, faculty_id) VALUES
('Biochemistry', (SELECT id FROM faculties WHERE short_name='CBS')),
('Botany', (SELECT id FROM faculties WHERE short_name='CBS')),
('Chemistry', (SELECT id FROM faculties WHERE short_name='CBS')),
('Computer Science', (SELECT id FROM faculties WHERE short_name='CBS')),
('Industrial Chemistry', (SELECT id FROM faculties WHERE short_name='CBS')),
('Industrial Mathematics', (SELECT id FROM faculties WHERE short_name='CBS')),
('Mathematics', (SELECT id FROM faculties WHERE short_name='CBS')),
('Microbiology', (SELECT id FROM faculties WHERE short_name='CBS')),
('Physics with Electronics', (SELECT id FROM faculties WHERE short_name='CBS')),
('Zoology', (SELECT id FROM faculties WHERE short_name='CBS'));

-- College of Engineering & Technology
INSERT IGNORE INTO departments (name, faculty_id) VALUES
('Agricultural Engineering', (SELECT id FROM faculties WHERE short_name='COET')),
('Biotechnology & Food Technology', (SELECT id FROM faculties WHERE short_name='COET')),
('Chemical Engineering', (SELECT id FROM faculties WHERE short_name='COET')),
('Civil & Construction Engineering', (SELECT id FROM faculties WHERE short_name='COET')),
('Computer Application Technology', (SELECT id FROM faculties WHERE short_name='COET')),
('Computer Engineering', (SELECT id FROM faculties WHERE short_name='COET')),
('Electrical & Electronics Engineering', (SELECT id FROM faculties WHERE short_name='COET')),
('Mechanical Engineering', (SELECT id FROM faculties WHERE short_name='COET')),
('Mechatronics Engineering', (SELECT id FROM faculties WHERE short_name='COET'));

-- College of Environmental Design & Technology
INSERT IGNORE INTO departments (name, faculty_id) VALUES
('Architecture', (SELECT id FROM faculties WHERE short_name='CEDT')),
('Arts & Industrial Design', (SELECT id FROM faculties WHERE short_name='CEDT')),
('Building Technology', (SELECT id FROM faculties WHERE short_name='CEDT')),
('Estate Management & Valuation', (SELECT id FROM faculties WHERE short_name='CEDT')),
('Quantity Surveying', (SELECT id FROM faculties WHERE short_name='CEDT')),
('Urban & Regional Planning', (SELECT id FROM faculties WHERE short_name='CEDT'));

-- University Administration
INSERT IGNORE INTO departments (name, faculty_id) VALUES
('Administration', (SELECT id FROM faculties WHERE short_name='ADMIN')),
('Academic Affairs', (SELECT id FROM faculties WHERE short_name='ADMIN')),
('Student Affairs', (SELECT id FROM faculties WHERE short_name='ADMIN')),
('Finance & Accounts', (SELECT id FROM faculties WHERE short_name='ADMIN')),
('Human Resources', (SELECT id FROM faculties WHERE short_name='ADMIN')),
('Library Services', (SELECT id FROM faculties WHERE short_name='ADMIN'));

-- Seed Initial Memos
INSERT IGNORE INTO memos (title, content, department, priority, visibility)
VALUES 
('End of Semester Examination Schedule', 'The final examination schedule for the Spring 2024 semester has been published. All students are advised to check their exam timetable and report any conflicts to the Academic Affairs office.', 'Academic Affairs', 'High', 'Public'),
('New Research Grant Opportunities', 'The Department of Computer Science is pleased to announce three new research grant opportunities for students and faculty members in the field of Artificial Intelligence and Data Science.', 'Computer Science', 'Medium', 'Public'),
('2024/2025 Registration Deadline Notice', 'All students are reminded that the deadline for course registration for the 2024/2025 academic session is approaching. Late registration will attract a penalty fee.', 'Academic Affairs', 'High', 'Public'),
('Engineering Faculty Orientation Programme', 'The College of Engineering & Technology will be hosting its orientation programme for all newly admitted students. Attendance is compulsory.', 'Civil & Construction Engineering', 'Medium', 'Public');
