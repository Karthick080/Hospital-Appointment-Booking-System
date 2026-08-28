const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllPatients } = require('../controllers/adminController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');

router.get('/dashboard', authenticate, authorize('admin'), getDashboardStats);
router.get('/patients', authenticate, authorize('admin'), getAllPatients);

module.exports = router;
