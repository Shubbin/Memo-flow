import db from '../config/db.js';

export const getFaculties = async (req, res) => {
  try {
    // Get all faculties with their departments
    const [faculties] = await db.execute('SELECT * FROM faculties ORDER BY name');
    const [departments] = await db.execute(
      'SELECT d.*, f.name as faculty_name, f.short_name FROM departments d LEFT JOIN faculties f ON d.faculty_id = f.id ORDER BY f.name, d.name'
    );

    // Group departments under their faculty
    const result = faculties.map(faculty => ({
      ...faculty,
      departments: departments.filter(d => d.faculty_id === faculty.id).map(d => ({
        id: d.id,
        name: d.name,
        head: d.head,
      }))
    }));

    res.json(result);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
