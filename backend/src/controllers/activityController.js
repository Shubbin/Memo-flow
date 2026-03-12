import db from '../config/db.js';

export const getActivityLog = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT a.*, u.name as user_name, u.role as user_role
      FROM activity_log a
      LEFT JOIN users u ON a.user_id = u.id
      ORDER BY a.created_at DESC
      LIMIT 100
    `);
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const createActivity = async (userId, action, description) => {
  try {
    await db.execute('INSERT INTO activity_log (user_id, action, description) VALUES (?, ?, ?)', 
      [userId, action, description]);
  } catch (err) {
    console.error('Failed to log activity:', err.message);
  }
};
