const pool = require('../config/db');

const getDashboardStats = async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const [[{ total_patients }]] = await pool.execute("SELECT COUNT(*) AS total_patients FROM users WHERE role='patient'");
    const [[{ total_doctors }]] = await pool.execute("SELECT COUNT(*) AS total_doctors FROM doctors");
    const [[{ today_appointments }]] = await pool.execute("SELECT COUNT(*) AS today_appointments FROM appointments WHERE appointment_date=?", [today]);
    const [[{ pending_appointments }]] = await pool.execute("SELECT COUNT(*) AS pending_appointments FROM appointments WHERE status='pending'");
    const [[{ completed_appointments }]] = await pool.execute("SELECT COUNT(*) AS completed_appointments FROM appointments WHERE status='completed'");
    const [[{ confirmed_appointments }]] = await pool.execute("SELECT COUNT(*) AS confirmed_appointments FROM appointments WHERE status='confirmed'");

    const [recent_appointments] = await pool.execute(
      `SELECT a.*, u1.name AS patient_name, u2.name AS doctor_name, d.specialization
       FROM appointments a
       JOIN users u1 ON a.patient_id=u1.id
       JOIN doctors d ON a.doctor_id=d.id
       JOIN users u2 ON d.user_id=u2.id
       ORDER BY a.created_at DESC LIMIT 10`
    );

    res.json({
      success: true,
      stats: { total_patients, total_doctors, today_appointments, pending_appointments, completed_appointments, confirmed_appointments },
      recent_appointments
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const getAllPatients = async (req, res) => {
  try {
    const [patients] = await pool.execute(
      `SELECT u.id, u.name, u.email, u.phone, u.created_at,
        COUNT(a.id) AS total_appointments
       FROM users u
       LEFT JOIN appointments a ON u.id = a.patient_id
       WHERE u.role='patient' GROUP BY u.id ORDER BY u.created_at DESC`
    );
    res.json({ success: true, patients });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getDashboardStats, getAllPatients };
