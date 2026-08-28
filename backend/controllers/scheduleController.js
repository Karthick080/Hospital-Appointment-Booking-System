const pool = require('../config/db');
const generateSlots = require('../utils/generateSlots');

const getScheduleByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const { date } = req.query;
    let query = 'SELECT * FROM schedules WHERE doctor_id = ?';
    const params = [doctorId];
    if (date) { query += ' AND date = ?'; params.push(date); }
    query += ' ORDER BY date, start_time';
    const [schedules] = await pool.execute(query, params);
    res.json({ success: true, schedules });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const getAvailableSlots = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const { date } = req.query;
    if (!date) return res.status(400).json({ success: false, message: 'Date is required.' });

    const [schedules] = await pool.execute(
      'SELECT * FROM schedules WHERE doctor_id = ? AND date = ?', [doctorId, date]
    );
    if (schedules.length === 0)
      return res.json({ success: true, slots: [], message: 'No schedule for this date.' });

    const schedule = schedules[0];
    const allSlots = generateSlots(schedule.start_time, schedule.end_time, schedule.slot_duration);

    const [booked] = await pool.execute(
      `SELECT appointment_time FROM appointments WHERE doctor_id=? AND appointment_date=? AND status NOT IN ('cancelled','rejected')`,
      [doctorId, date]
    );
    const bookedSet = new Set(booked.map(b => b.appointment_time));

    const slots = allSlots.map(time => ({ time, available: !bookedSet.has(time) }));
    res.json({ success: true, slots });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const createSchedule = async (req, res) => {
  try {
    const { doctor_id, date, start_time, end_time, slot_duration } = req.body;
    if (!doctor_id || !date || !start_time || !end_time)
      return res.status(400).json({ success: false, message: 'Required fields missing.' });

    if (req.user.role === 'doctor') {
      const [docs] = await pool.execute('SELECT id FROM doctors WHERE id = ? AND user_id = ?', [doctor_id, req.user.id]);
      if (docs.length === 0) return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    const [result] = await pool.execute(
      'INSERT INTO schedules (doctor_id, date, start_time, end_time, slot_duration) VALUES (?, ?, ?, ?, ?)',
      [doctor_id, date, start_time, end_time, slot_duration || 30]
    );
    res.status(201).json({ success: true, message: 'Schedule created.', scheduleId: result.insertId });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ success: false, message: 'Schedule already exists for this date.' });
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const updateSchedule = async (req, res) => {
  try {
    const { date, start_time, end_time, slot_duration } = req.body;
    const [result] = await pool.execute(
      `UPDATE schedules SET date=COALESCE(?,date), start_time=COALESCE(?,start_time),
       end_time=COALESCE(?,end_time), slot_duration=COALESCE(?,slot_duration) WHERE id=?`,
      [date||null, start_time||null, end_time||null, slot_duration||null, req.params.id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Schedule not found.' });
    res.json({ success: true, message: 'Schedule updated.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const deleteSchedule = async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM schedules WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Schedule not found.' });
    res.json({ success: true, message: 'Schedule deleted.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getScheduleByDoctor, getAvailableSlots, createSchedule, updateSchedule, deleteSchedule };
