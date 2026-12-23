const express = require('express');
const { createRequest, getRequests, getMyRequests, updateRequest, assignWorker , deleteRequest } = require('../controllers/requestController');
const protect = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.post('/', protect, createRequest);
router.get('/mine', protect, getMyRequests);
router.get('/', protect, admin, getRequests);
router.put('/:id', protect, admin, updateRequest);
router.put('/:id/assign', protect, admin, assignWorker);
router.delete('/:id', protect, admin, deleteRequest);

module.exports = router;
