require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function seed() {
  const conn = await mysql.createConnection(
    process.env.DATABASE_URL || {
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'hospital_db',
      multipleStatements: true
    }
  );

  console.log('🌱 Seeding database...');

  // Hash passwords
  const adminPass = await bcrypt.hash('admin123', 12);
  const docPass = await bcrypt.hash('doctor123', 12);
  const patientPass = await bcrypt.hash('patient123', 12);

  // Clear existing data
  await conn.execute('SET FOREIGN_KEY_CHECKS=0');
  await conn.execute('TRUNCATE TABLE notifications');
  await conn.execute('TRUNCATE TABLE prescriptions');
  await conn.execute('TRUNCATE TABLE medical_records');
  await conn.execute('TRUNCATE TABLE departments');
  await conn.execute('TRUNCATE TABLE appointments');
  await conn.execute('TRUNCATE TABLE schedules');
  await conn.execute('TRUNCATE TABLE doctors');
  await conn.execute('TRUNCATE TABLE users');
  await conn.execute('SET FOREIGN_KEY_CHECKS=1');
  // Insert Departments
  const departments = [
    ['Cardiology', 'Expert heart care and surgery.', 'FaHeartbeat'],
    ['Neurology', 'Advanced brain and nervous system treatments.', 'FaBrain'],
    ['Orthopedics', 'Bone, joint and muscle care.', 'FaBone'],
    ['Pediatrics', 'Comprehensive care for children and infants.', 'FaBaby'],
    ['Dermatology', 'Skin, hair and nail treatments.', 'FaStethoscope'],
    ['General Medicine', 'Primary care and internal medicine.', 'FaUserMd']
  ];
  for (const dept of departments) {
    await conn.execute('INSERT INTO departments (name, description, icon) VALUES (?, ?, ?)', dept);
  }


  // Insert Admin
  await conn.execute(
    'INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)',
    ['Admin', 'admin@hospital.com', adminPass, 'admin', '9000000000']
  );

  // Insert Doctors (users)
  const doctorData = [
    ['Dr. Ravi Kumar', 'ravi@hospital.com', docPass, 'doctor', '9111111111'],
    ['Dr. Priya Sharma', 'priya@hospital.com', docPass, 'doctor', '9222222222'],
    ['Dr. Arjun Mehta', 'arjun@hospital.com', docPass, 'doctor', '9333333333'],
    ['Dr. Kavitha Nair', 'kavitha@hospital.com', docPass, 'doctor', '9444444444'],
  ];
  for (const d of doctorData) {
    await conn.execute('INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)', d);
  }

  // Get doctor user IDs
  const [docUsers] = await conn.execute("SELECT id FROM users WHERE role='doctor' ORDER BY id");

  // Insert Doctor profiles
  const profiles = [
    [docUsers[0].id, 'Cardiologist', 'MBBS, MD (Cardiology)', 12, 800.00, 'Expert in heart diseases and cardiac care with 12+ years of experience.'],
    [docUsers[1].id, 'Dermatologist', 'MBBS, MD (Dermatology)', 8, 600.00, 'Specialist in skin, hair and nail conditions.'],
    [docUsers[2].id, 'General Physician', 'MBBS, MD (General Medicine)', 10, 400.00, 'Experienced general physician for all primary care needs.'],
    [docUsers[3].id, 'Neurologist', 'MBBS, DM (Neurology)', 15, 1000.00, 'Expert in brain and nervous system disorders.'],
  ];
  for (const p of profiles) {
    await conn.execute(
      'INSERT INTO doctors (user_id, specialization, qualification, experience, consultation_fee, bio) VALUES (?, ?, ?, ?, ?, ?)', p
    );
  }

  // Get doctor IDs
  const [doctors] = await conn.execute('SELECT id FROM doctors ORDER BY id');

  // Generate dates (next 7 days)
  const today = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dateStr = d.toISOString().slice(0, 10);
    for (const doc of doctors) {
      await conn.execute(
        'INSERT INTO schedules (doctor_id, date, start_time, end_time, slot_duration) VALUES (?, ?, ?, ?, ?)',
        [doc.id, dateStr, '09:00:00', '17:00:00', 30]
      ).catch(() => {}); // ignore duplicates
    }
  }

  // Insert sample patients
  const patientData = [
    ['Example Patient', 'example@example.com', patientPass, 'patient', '9500000001'],
    ['Sneha Patel', 'sneha@example.com', patientPass, 'patient', '9500000002'],
    ['Rahul Singh', 'rahul@example.com', patientPass, 'patient', '9500000003'],
  ];
  for (const p of patientData) {
    await conn.execute('INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)', p);
  }

  const [patients] = await conn.execute("SELECT id FROM users WHERE role='patient' ORDER BY id");

  // Insert sample appointments
  const apptDate = new Date(today);
  apptDate.setDate(today.getDate() + 1);
  const apptDateStr = apptDate.toISOString().slice(0, 10);

  const sampleAppts = [
    [patients[0].id, doctors[0].id, apptDateStr, '09:00:00', 'confirmed', 'Chest pain checkup'],
    [patients[1].id, doctors[1].id, apptDateStr, '10:00:00', 'pending', 'Skin rash treatment'],
    [patients[2].id, doctors[2].id, apptDateStr, '11:00:00', 'pending', 'Routine checkup'],
  ];
  for (const a of sampleAppts) {
    await conn.execute(
      'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, reason) VALUES (?, ?, ?, ?, ?, ?)', a
    ).catch(() => {});
  }

  await conn.end();
  console.log('✅ Database seeded successfully!');
  console.log('\n📋 Demo Credentials:');
  console.log('  Admin   → admin@hospital.com / admin123');
  console.log('  Doctor  → ravi@hospital.com / doctor123');
  console.log('  Patient → example@example.com / patient123');
}

seed().catch(err => { console.error('❌ Seed failed:', err.message); process.exit(1); });
