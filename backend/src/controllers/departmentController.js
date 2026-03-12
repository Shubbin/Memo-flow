import db from '../config/db.js';

export const getDepartments = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        d.id, 
        d.name, 
        d.head, 
        COUNT(DISTINCT u.id) as members,
        COUNT(DISTINCT m.id) as memos
      FROM departments d
      LEFT JOIN users u ON u.department = d.name
      LEFT JOIN memos m ON m.department = d.name
      GROUP BY d.id, d.name, d.head
      ORDER BY d.name
    `);
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const createDepartment = async (req, res) => {
  const { name, head } = req.body;
  try {
    const [result] = await db.execute('INSERT INTO departments (name, head) VALUES (?, ?)', [name, head]);
    res.json({ id: result.insertId, name, head, members: 0, memos: 0 });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const updateDepartment = async (req, res) => {
  const { name, head } = req.body;
  try {
    await db.execute('UPDATE departments SET name = ?, head = ? WHERE id = ?', [name, head, req.params.id]);
    res.json({ msg: 'Department updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    await db.execute('DELETE FROM departments WHERE id = ?', [req.params.id]);
    res.json({ msg: 'Department deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
