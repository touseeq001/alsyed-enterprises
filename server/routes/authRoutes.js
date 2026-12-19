const express = require('express');
const { register, login, logout, getMe, getCustomers } = require('../controllers/authController');
const protect = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', protect, getMe);
router.get('/customers', protect, admin, getCustomers);

module.exports = router;
