const express = require('express');
const { getAnalytics } = require('../controllers/analyticsController');
const protect = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.get('/', protect, admin, getAnalytics);

module.exports = router;
