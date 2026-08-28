const pool = require('../config/db');

// Get Patient Medical Records
exports.getMedicalRecords = async (req, res, next) => {
  try {
    const query = `
      SELECT mr.*, d.specialization, u.name as doctor_name 
      FROM medical_records mr
      JOIN doctors d ON mr.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      WHERE mr.patient_id = ?
      ORDER BY mr.record_date DESC
    `;
    const [records] = await pool.execute(query, [req.user.id]);
    res.json({ success: true, count: records.length, data: records });
  } catch (error) {
    next(error);
  }
};

// Get Patient Prescriptions
exports.getPrescriptions = async (req, res, next) => {
  try {
    const query = `
      SELECT p.*, d.specialization, u.name as doctor_name 
      FROM prescriptions p
      JOIN doctors d ON p.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      WHERE p.patient_id = ?
      ORDER BY p.prescription_date DESC
    `;
    const [prescriptions] = await pool.execute(query, [req.user.id]);
    res.json({ success: true, count: prescriptions.length, data: prescriptions });
  } catch (error) {
    next(error);
  }
};

// Doctor: Add Medical Record
exports.addMedicalRecord = async (req, res, next) => {
  try {
    const { patient_id, appointment_id, diagnosis, notes, record_date } = req.body;
    
    // Get doctor_id for the logged in user
    const [doctors] = await pool.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
    if (doctors.length === 0) return res.status(403).json({ success: false, message: 'Not authorized as doctor' });
    const doctor_id = doctors[0].id;

    await pool.execute(
      'INSERT INTO medical_records (patient_id, doctor_id, appointment_id, diagnosis, notes, record_date) VALUES (?, ?, ?, ?, ?, ?)',
      [patient_id, doctor_id, appointment_id || null, diagnosis, notes, record_date]
    );

    res.status(201).json({ success: true, message: 'Medical record added successfully' });
  } catch (error) {
    next(error);
  }
};

// Doctor: Add Prescription
exports.addPrescription = async (req, res, next) => {
  try {
    const { patient_id, appointment_id, medicine_name, dosage, duration, instructions, prescription_date } = req.body;
    
    // Get doctor_id for the logged in user
    const [doctors] = await pool.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
    if (doctors.length === 0) return res.status(403).json({ success: false, message: 'Not authorized as doctor' });
    const doctor_id = doctors[0].id;

    await pool.execute(
      'INSERT INTO prescriptions (patient_id, doctor_id, appointment_id, medicine_name, dosage, duration, instructions, prescription_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [patient_id, doctor_id, appointment_id || null, medicine_name, dosage, duration, instructions, prescription_date]
    );

    res.status(201).json({ success: true, message: 'Prescription added successfully' });
  } catch (error) {
    next(error);
  }
};
