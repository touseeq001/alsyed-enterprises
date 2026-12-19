const express = require('express');
const { createContact, getContacts, deleteContact } = require('../controllers/contactController');
const protect = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.post('/', createContact);
router.get('/', protect, admin, getContacts);
router.delete('/:id', protect, admin, deleteContact);

module.exports = router;
