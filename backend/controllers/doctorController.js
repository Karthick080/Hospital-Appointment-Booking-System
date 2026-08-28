const bcrypt = require('bcryptjs');
const pool = require('../config/db');

const getAllDoctors = async (req, res) => {
  try {
    const { specialization, search } = req.query;
    let query = `SELECT d.*, u.name, u.email, u.phone FROM doctors d JOIN users u ON d.user_id = u.id WHERE 1=1`;
    const params = [];

    if (specialization) { query += ' AND d.specialization = ?'; params.push(specialization); }
    if (search) { query += ' AND (u.name LIKE ? OR d.specialization LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }
    query += ' ORDER BY u.name';

    const [doctors] = await pool.execute(query, params);
    res.json({ success: true, doctors });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const getDoctorById = async (req, res) => {
  try {
    const [doctors] = await pool.execute(
      'SELECT d.*, u.name, u.email, u.phone FROM doctors d JOIN users u ON d.user_id = u.id WHERE d.id = ?',
      [req.params.id]
    );
    if (doctors.length === 0)
      return res.status(404).json({ success: false, message: 'Doctor not found.' });
    res.json({ success: true, doctor: doctors[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const createDoctor = async (req, res) => {
  try {
    const { name, email, password, phone, specialization, qualification, experience, consultation_fee, bio } = req.body;
    if (!name || !email || !password || !specialization)
      return res.status(400).json({ success: false, message: 'Required fields missing.' });

    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0)
      return res.status(409).json({ success: false, message: 'Email already registered.' });

    const hashed = await bcrypt.hash(password, 12);
    const [userResult] = await pool.execute(
      'INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashed, 'doctor', phone || null]
    );
    const [docResult] = await pool.execute(
      'INSERT INTO doctors (user_id, specialization, qualification, experience, consultation_fee, bio) VALUES (?, ?, ?, ?, ?, ?)',
      [userResult.insertId, specialization, qualification || null, experience || 0, consultation_fee || 0, bio || null]
    );

    res.status(201).json({ success: true, message: 'Doctor created successfully.', doctorId: docResult.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const updateDoctor = async (req, res) => {
  try {
    const { specialization, qualification, experience, consultation_fee, bio, name, phone } = req.body;
    const doctorId = req.params.id;

    const [doctors] = await pool.execute('SELECT user_id FROM doctors WHERE id = ?', [doctorId]);
    if (doctors.length === 0)
      return res.status(404).json({ success: false, message: 'Doctor not found.' });

    const userId = doctors[0].user_id;
    if (name || phone) {
      await pool.execute(
        'UPDATE users SET name = COALESCE(?, name), phone = COALESCE(?, phone) WHERE id = ?',
        [name || null, phone || null, userId]
      );
    }
    await pool.execute(
      `UPDATE doctors SET specialization=COALESCE(?,specialization), qualification=COALESCE(?,qualification),
       experience=COALESCE(?,experience), consultation_fee=COALESCE(?,consultation_fee), bio=COALESCE(?,bio) WHERE id=?`,
      [specialization||null, qualification||null, experience||null, consultation_fee||null, bio||null, doctorId]
    );
    res.json({ success: true, message: 'Doctor updated successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const deleteDoctor = async (req, res) => {
  try {
    const [doctors] = await pool.execute('SELECT user_id FROM doctors WHERE id = ?', [req.params.id]);
    if (doctors.length === 0)
      return res.status(404).json({ success: false, message: 'Doctor not found.' });

    // Cascade handled by FK, just delete user
    await pool.execute('DELETE FROM users WHERE id = ?', [doctors[0].user_id]);
    res.json({ success: true, message: 'Doctor deleted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const getSpecializations = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT DISTINCT specialization FROM doctors ORDER BY specialization');
    res.json({ success: true, specializations: rows.map(r => r.specialization) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getAllDoctors, getDoctorById, createDoctor, updateDoctor, deleteDoctor, getSpecializations };
