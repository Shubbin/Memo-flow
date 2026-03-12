import db from '../config/db.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getMemos = async (req, res) => {
  try {
    const { visibility, department, author_id } = req.query;
    // Join departments to get faculty_id for Dean filtering
    let query = `
      SELECT m.*, u.name as author_name, d.faculty_id 
      FROM memos m 
      LEFT JOIN users u ON m.author_id = u.id 
      LEFT JOIN departments d ON m.department = d.name
    `;
    let params = [];
    let conditions = [];

    // Base visibility filter for non-admins
    if (!req.user) {
      // Public only if not logged in
      conditions.push('m.visibility = "Public"');
    } else if (req.user.role === 'Administrator' || req.user.role === 'ICT') {
      // Admins see all by default, but can filter by query
      if (visibility) {
        conditions.push('m.visibility = ?');
        params.push(visibility);
      }
    } else if (req.user.role === 'Dean') {
      // Deans see all in their faculty + any Public memos
      conditions.push('(d.faculty_id = ? OR m.visibility = "Public")');
      params.push(req.user.faculty_id);
      if (visibility) {
        conditions.push('m.visibility = ?');
        params.push(visibility);
      }
    } else {
      // HOD, Lecturer, Staff: see their department's memos + any Public memos
      conditions.push('(m.department = ? OR m.visibility = "Public")');
      params.push(req.user.department);
      if (visibility) {
        conditions.push('m.visibility = ?');
        params.push(visibility);
      }
    }

    // Optional query filters
    if (department) {
      conditions.push('m.department = ?');
      params.push(department);
    }
    if (author_id) {
      conditions.push('m.author_id = ?');
      params.push(author_id);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY m.created_at DESC';

    const [rows] = await db.execute(query, params);
    const parsedRows = rows.map(memo => ({
      ...memo,
      author_name: req.user ? memo.author_name : 'Department Official',
      attachments: JSON.parse(memo.attachments || '[]')
    }));
    res.json(parsedRows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const getMemoById = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT m.*, u.name as author_name FROM memos m LEFT JOIN users u ON m.author_id = u.id WHERE m.id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Memo not found' });
    }
    const memo = {
      ...rows[0],
      author_name: req.user ? rows[0].author_name : 'Department Official',
      attachments: JSON.parse(rows[0].attachments || '[]')
    };
    res.json(memo);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const createMemo = async (req, res) => {
  const { title, content, department, priority, visibility, event_date } = req.body;
  
  // Restriction: Only specific roles can create memos
  const allowedRoles = ['Lecturer', 'HOD', 'Dean', 'Administrator'];
  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ msg: 'Unauthorized: Only academic/admin staff can create memos' });
  }

  // Handle uploaded files
  const attachmentFiles = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

  try {
    // If HOD/Lecturer, enforce their own department
    const targetDept = (req.user.role === 'Lecturer' || req.user.role === 'HOD') ? req.user.department : department;

    const [result] = await db.execute(
      'INSERT INTO memos (title, content, author_id, department, priority, visibility, attachments, event_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, content, req.user.id, targetDept, priority, visibility, JSON.stringify(attachmentFiles), event_date || null]
    );

    res.json({ id: result.insertId, title, content, department: targetDept, priority, visibility, attachments: attachmentFiles, event_date });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const updateMemo = async (req, res) => {
  const { title, content, department, priority, visibility, attachments, event_date } = req.body;

  try {
    await db.execute(
      'UPDATE memos SET title = ?, content = ?, department = ?, priority = ?, visibility = ?, attachments = ?, event_date = ? WHERE id = ?',
      [title, content, department, priority, visibility, JSON.stringify(attachments || []), event_date || null, req.params.id]
    );

    res.json({ msg: 'Memo updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const requestDeletion = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT m.*, u.name as author_name FROM memos m LEFT JOIN users u ON m.author_id = u.id WHERE m.id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ msg: 'Memo not found' });
    
    const memo = rows[0];
    const requester = req.user.name;
    const requesterRole = req.user.role;

    // Create notification for the author
    await db.execute(
      'INSERT INTO notifications (user_id, message, type) VALUES (?, ?, ?)',
      [memo.author_id, `${requesterRole} ${requester} has requested that you delete the memo: "${memo.title}". Reason: Policy compliance.`, 'warning']
    );

    res.json({ msg: 'Deletion request sent to author' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const deleteMemo = async (req, res) => {
  try {
    // Fetch memo to check permissions and get attachment paths
    const [rows] = await db.execute(`
      SELECT m.*, d.faculty_id 
      FROM memos m 
      LEFT JOIN departments d ON m.department = d.name 
      WHERE m.id = ?
    `, [req.params.id]);
    
    if (rows.length === 0) return res.status(404).json({ msg: 'Memo not found' });
    
    const memo = rows[0];

    // Permission Check
    const isAuthor = memo.author_id === req.user.id;
    const isAdmin = req.user.role === 'Administrator';
    const isDeanScope = req.user.role === 'Dean' && memo.faculty_id === req.user.faculty_id;
    const isHODScope = req.user.role === 'HOD' && memo.department === req.user.department;

    if (!isAuthor && !isAdmin && !isDeanScope && !isHODScope) {
      return res.status(403).json({ msg: 'Unauthorized to delete this memo' });
    }

    const attachments = JSON.parse(memo.attachments || '[]');
      
      // Delete files from filesystem
      for (const filePath of attachments) {
        try {
          const absolutePath = path.join(__dirname, '../../', filePath);
          await fs.unlink(absolutePath);
        } catch (err) {
          console.error(`Failed to delete file ${filePath}:`, err.message);
        }
      }

    await db.execute('DELETE FROM memos WHERE id = ?', [req.params.id]);
    res.json({ msg: 'Memo and attachments deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
