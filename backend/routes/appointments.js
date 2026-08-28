const express = require('express');
const router = express.Router();
const {
  bookAppointment, getMyAppointments, getDoctorAppointments,
  getAllAppointments, updateAppointmentStatus, deleteAppointment
} = require('../controllers/appointmentController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');

router.post('/', authenticate, authorize('patient'), bookAppointment);
router.get('/my', authenticate, authorize('patient'), getMyAppointments);
router.get('/doctor', authenticate, authorize('doctor'), getDoctorAppointments);
router.get('/all', authenticate, authorize('admin'), getAllAppointments);
router.put('/:id/status', authenticate, updateAppointmentStatus);
router.delete('/:id', authenticate, authorize('admin'), deleteAppointment);

module.exports = router;
