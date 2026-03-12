import db from '../config/db.js';

export const getBlogPosts = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT p.*, u.name as author_name FROM blog_posts p LEFT JOIN users u ON p.author_id = u.id ORDER BY p.created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const getBlogPostById = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT p.*, u.name as author_name FROM blog_posts p LEFT JOIN users u ON p.author_id = u.id WHERE p.id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Post not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const createBlogPost = async (req, res) => {
  const { title, content, preview } = req.body;

  try {
    const [result] = await db.execute(
      'INSERT INTO blog_posts (title, content, preview, author_id) VALUES (?, ?, ?, ?)',
      [title, content, preview, req.user.id]
    );

    res.json({ id: result.insertId, title, content, preview });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
