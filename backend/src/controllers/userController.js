import db from '../config/db.js';
import bcrypt from 'bcryptjs';

export const getUsers = async (req, res) => {
  try {
    let query = 'SELECT id, name, email, role, department, faculty_id, created_at FROM users';
    let params = [];

    if (req.user.role === 'HOD') {
      query += ' WHERE department = ?';
      params.push(req.user.department);
    } else if (req.user.role === 'Dean') {
      query += ' WHERE faculty_id = ?';
      params.push(req.user.faculty_id);
    } else if (req.user.role === 'Administrator' || req.user.role === 'ICT') {
      // Sees all
    } else {
      // Staff/Lecturer shouldn't reach here due to checkRole, but for safety:
      return res.status(403).json({ msg: 'Unauthorized' });
    }

    query += ' ORDER BY created_at DESC';
    const [rows] = await db.execute(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const createUser = async (req, res) => {
  const { name, email, password, role, department, faculty_id } = req.body;
  const currentUser = req.user;
  
  // Role & Scoping Checks
  let finalRole = role || 'Staff';
  let finalDept = department;
  let finalFacultyId = faculty_id || null;

  if (currentUser.role === 'HOD') {
    if (!['Staff', 'Lecturer'].includes(finalRole)) {
      return res.status(403).json({ msg: 'HODs can only create Staff or Lecturer accounts' });
    }
    finalDept = currentUser.department;
    finalFacultyId = currentUser.faculty_id;
  } else if (currentUser.role === 'Dean') {
    if (!['Staff', 'Lecturer', 'HOD'].includes(finalRole)) {
      return res.status(403).json({ msg: 'Deans can only create Staff, Lecturer, or HOD accounts' });
    }
    finalFacultyId = currentUser.faculty_id;
  } else if (!['Administrator', 'ICT'].includes(currentUser.role)) {
    return res.status(403).json({ msg: 'Unauthorized to create users' });
  }

  try {
    const [existing] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(400).json({ msg: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, role, department, faculty_id) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, hashed, finalRole, finalDept, finalFacultyId]
    );
    res.json({ id: result.insertId, name, email, role: finalRole, department: finalDept, faculty_id: finalFacultyId });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const updateUser = async (req, res) => {
  const { name, email, role, department } = req.body;
  try {
    await db.execute('UPDATE users SET name = ?, email = ?, role = ?, department = ? WHERE id = ?',
      [name, email, role, department, req.params.id]);
    res.json({ msg: 'User updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const deleteUser = async (req, res) => {
  try {
    await db.execute('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ msg: 'User deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const updateProfile = async (req, res) => {
  const { name, email, department } = req.body;
  try {
    await db.execute('UPDATE users SET name = ?, email = ?, department = ? WHERE id = ?',
      [name, email, department, req.user.id]);
    const [rows] = await db.execute('SELECT id, name, email, role, department FROM users WHERE id = ?', [req.user.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  try {
    const [rows] = await db.execute('SELECT password FROM users WHERE id = ?', [req.user.id]);
    const isMatch = await bcrypt.compare(currentPassword, rows[0].password);
    if (!isMatch) return res.status(400).json({ msg: 'Incorrect current password' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(newPassword, salt);
    await db.execute('UPDATE users SET password = ? WHERE id = ?', [hashed, req.user.id]);
    res.json({ msg: 'Password updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
