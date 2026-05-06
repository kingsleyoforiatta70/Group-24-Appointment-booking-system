const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  rescheduleAppointment,
} = require('../controllers/appointmentController');

router.use(authenticate);

router.post('/', bookAppointment);
router.get('/my', getMyAppointments);
router.patch('/:id/cancel', cancelAppointment);
router.patch('/:id/reschedule', rescheduleAppointment);

module.exports = router;
