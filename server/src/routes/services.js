const express = require('express');
const router = express.Router();
const { getServices, getService, getServiceSlots } = require('../controllers/serviceController');

router.get('/', getServices);
router.get('/:id', getService);
router.get('/:id/slots', getServiceSlots);

module.exports = router;
