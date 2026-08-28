const express = require('express');
const router = express.Router();
const recordController = require('../controllers/recordController');
const authenticate = require('../middleware/auth');

router.get('/medical-records', authenticate, recordController.getMedicalRecords);
router.get('/prescriptions', authenticate, recordController.getPrescriptions);

router.post('/medical-records', authenticate, authenticate.authorize('doctor'), recordController.addMedicalRecord);
router.post('/prescriptions', authenticate, authenticate.authorize('doctor'), recordController.addPrescription);

module.exports = router;
