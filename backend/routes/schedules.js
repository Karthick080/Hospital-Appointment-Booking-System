const express = require('express');
const router = express.Router();
const { getScheduleByDoctor, getAvailableSlots, createSchedule, updateSchedule, deleteSchedule } = require('../controllers/scheduleController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');

router.get('/:doctorId', getScheduleByDoctor);
router.get('/:doctorId/slots', getAvailableSlots);
router.post('/', authenticate, authorize('admin', 'doctor'), createSchedule);
router.put('/:id', authenticate, authorize('admin', 'doctor'), updateSchedule);
router.delete('/:id', authenticate, authorize('admin', 'doctor'), deleteSchedule);

module.exports = router;
