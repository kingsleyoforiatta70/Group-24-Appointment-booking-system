const express = require('express');
const router = express.Router();
const { authenticate, requireAdmin } = require('../middleware/auth');
const {
  getDashboardStats,
  getAllAppointments,
  updateAppointmentStatus,
  createService,
  updateService,
  deleteService,
  createSlots,
  getAllUsers,
} = require('../controllers/adminController');

router.use(authenticate, requireAdmin);

router.get('/stats', getDashboardStats);
router.get('/appointments', getAllAppointments);
router.patch('/appointments/:id/status', updateAppointmentStatus);
router.get('/users', getAllUsers);

router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);
router.post('/services/:id/slots', createSlots);

module.exports = router;
