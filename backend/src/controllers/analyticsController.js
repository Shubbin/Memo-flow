import db from '../config/db.js';

export const getAnalytics = async (req, res) => {
  const { role, department, faculty_id } = req.user;

  try {
    let whereClause = 'WHERE 1=1';
    let joins = '';
    let params = [];

    if (role === 'Dean' && faculty_id) {
      joins = 'JOIN departments d ON m.department = d.name';
      whereClause = 'WHERE d.faculty_id = ?';
      params = [faculty_id];
    } else if (role === 'HOD' && department) {
      whereClause = 'WHERE m.department = ?';
      params = [department];
    }

    const [[totalMemos]] = await db.execute(`SELECT COUNT(*) as total FROM memos m ${joins} ${whereClause}`, params);
    
    // For users and departments, we filter based on department location
    let userWhere = 'WHERE 1=1';
    let userParams = [];
    if (role === 'Dean' && faculty_id) {
      userWhere = 'WHERE department IN (SELECT name FROM departments WHERE faculty_id = ?)';
      userParams = [faculty_id];
    } else if (role === 'HOD' && department) {
      userWhere = 'WHERE department = ?';
      userParams = [department];
    }

    const [[totalUsers]] = await db.execute(`SELECT COUNT(*) as total FROM users ${userWhere}`, userParams);
    const [[totalDepts]] = await db.execute(`SELECT COUNT(DISTINCT department) as total FROM users ${userWhere} AND department IS NOT NULL`, userParams);
    const [[unreadMemos]] = await db.execute(`SELECT COUNT(*) as total FROM memos m ${joins} ${whereClause} AND m.visibility = 'Public'`, params);

    // Memos per department
    const [deptData] = await db.execute(`
      SELECT m.department as name, COUNT(*) as memos 
      FROM memos m
      ${joins}
      ${whereClause}
      GROUP BY m.department 
      ORDER BY memos DESC
    `, params);

    // Visibility Breakdown
    const [visData] = await db.execute(`
      SELECT m.visibility as name, COUNT(*) as value
      FROM memos m
      ${joins}
      ${whereClause}
      GROUP BY m.visibility
    `, params);

    // Monthly memo volume (last 9 months)
    const [monthlyData] = await db.execute(`
      SELECT 
        DATE_FORMAT(m.created_at, '%b') as month,
        COUNT(*) as memos,
        YEAR(m.created_at) as year,
        MONTH(m.created_at) as month_num
      FROM memos m
      ${joins}
      ${whereClause} AND m.created_at >= DATE_SUB(NOW(), INTERVAL 9 MONTH)
      GROUP BY year, month_num, month
      ORDER BY year, month_num
    `, params);

    res.json({
      stats: {
        totalMemos: totalMemos.total,
        totalUsers: totalUsers.total,
        totalDepartments: totalDepts.total,
        publicMemos: unreadMemos.total
      },
      deptData,
      visData,
      monthlyData
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
