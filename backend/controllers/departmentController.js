const pool = require('../config/db');

exports.getDepartments = async (req, res, next) => {
  try {
    const [departments] = await pool.execute('SELECT * FROM departments ORDER BY name');
    res.json({ success: true, count: departments.length, data: departments });
  } catch (error) {
    next(error);
  }
};
