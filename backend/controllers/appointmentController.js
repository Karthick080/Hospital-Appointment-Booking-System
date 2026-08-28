const pool = require('../config/db');
const generateSlots = require('../utils/generateSlots');

const bookAppointment = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const { doctor_id, appointment_date, appointment_time, reason } = req.body;
    const patient_id = req.user.id;

    if (!doctor_id || !appointment_date || !appointment_time) {
      await conn.rollback();
      return res.status(400).json({ success: false, message: 'Required fields missing.' });
    }

    // Verify schedule exists
    const [schedules] = await conn.execute(
      'SELECT * FROM schedules WHERE doctor_id = ? AND date = ?', [doctor_id, appointment_date]
    );
    if (schedules.length === 0) {
      await conn.rollback();
      return res.status(400).json({ success: false, message: 'No schedule for this date.' });
    }

    // Validate slot is in schedule
    const { start_time, end_time, slot_duration } = schedules[0];
    const validSlots = generateSlots(start_time, end_time, slot_duration);
    if (!validSlots.includes(appointment_time)) {
      await conn.rollback();
      return res.status(400).json({ success: false, message: 'Invalid time slot.' });
    }

    // Lock and check duplicate
    const [existing] = await conn.execute(
      `SELECT id FROM appointments WHERE doctor_id=? AND appointment_date=? AND appointment_time=? AND status NOT IN ('cancelled','rejected') FOR UPDATE`,
      [doctor_id, appointment_date, appointment_time]
    );
    if (existing.length > 0) {
      await conn.rollback();
      return res.status(409).json({ success: false, message: 'This slot is already booked. Please choose another.' });
    }

    const [result] = await conn.execute(
      `INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, reason) VALUES (?, ?, ?, ?, 'pending', ?)`,
      [patient_id, doctor_id, appointment_date, appointment_time, reason || null]
    );
    await conn.commit();

    res.status(201).json({ success: true, message: 'Appointment booked successfully!', appointmentId: result.insertId });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ success: false, message: 'This slot is already booked. Please choose another.' });
    }
    res.status(500).json({ success: false, message: 'Server error.' });
  } finally {
    conn.release();
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const [appointments] = await pool.execute(
      `SELECT a.*, u.name AS doctor_name, d.specialization, d.consultation_fee
       FROM appointments a
       JOIN doctors d ON a.doctor_id = d.id
       JOIN users u ON d.user_id = u.id
       WHERE a.patient_id = ?
       ORDER BY a.appointment_date DESC, a.appointment_time DESC`,
      [req.user.id]
    );
    res.json({ success: true, appointments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const getDoctorAppointments = async (req, res) => {
  try {
    const [docs] = await pool.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
    if (docs.length === 0)
      return res.status(404).json({ success: false, message: 'Doctor profile not found.' });

    const [appointments] = await pool.execute(
      `SELECT a.*, u.name AS patient_name, u.phone AS patient_phone, u.email AS patient_email
       FROM appointments a JOIN users u ON a.patient_id = u.id
       WHERE a.doctor_id = ?
       ORDER BY a.appointment_date DESC, a.appointment_time DESC`,
      [docs[0].id]
    );
    res.json({ success: true, appointments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const getAllAppointments = async (req, res) => {
  try {
    const [appointments] = await pool.execute(
      `SELECT a.*,
        u1.name AS patient_name, u1.email AS patient_email,
        u2.name AS doctor_name, d.specialization
       FROM appointments a
       JOIN users u1 ON a.patient_id = u1.id
       JOIN doctors d ON a.doctor_id = d.id
       JOIN users u2 ON d.user_id = u2.id
       ORDER BY a.created_at DESC`
    );
    res.json({ success: true, appointments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const valid = ['pending', 'confirmed', 'rejected', 'completed', 'cancelled'];
    if (!valid.includes(status))
      return res.status(400).json({ success: false, message: 'Invalid status.' });

    if (req.user.role === 'doctor') {
      const [docs] = await pool.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
      if (docs.length === 0) return res.status(404).json({ success: false, message: 'Doctor not found.' });
      const [appt] = await pool.execute('SELECT id FROM appointments WHERE id=? AND doctor_id=?', [id, docs[0].id]);
      if (appt.length === 0) return res.status(403).json({ success: false, message: 'Not authorized.' });
      if (!['confirmed', 'rejected', 'completed'].includes(status))
        return res.status(403).json({ success: false, message: 'Doctors can only confirm, reject or complete.' });
    }

    if (req.user.role === 'patient') {
      if (status !== 'cancelled')
        return res.status(403).json({ success: false, message: 'Patients can only cancel appointments.' });
      const [appt] = await pool.execute('SELECT id FROM appointments WHERE id=? AND patient_id=?', [id, req.user.id]);
      if (appt.length === 0) return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    const [result] = await pool.execute('UPDATE appointments SET status = ? WHERE id = ?', [status, id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Appointment not found.' });

    res.json({ success: true, message: `Appointment ${status} successfully.` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM appointments WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Appointment not found.' });
    res.json({ success: true, message: 'Appointment deleted.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = {
  bookAppointment, getMyAppointments, getDoctorAppointments,
  getAllAppointments, updateAppointmentStatus, deleteAppointment
};
