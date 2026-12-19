const express = require('express');
const { createWorker, getWorkers, getWorkerById, updateWorker, deleteWorker } = require('../controllers/workerController');
const protect = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.get('/', protect, admin, getWorkers);
router.get('/:id', protect, admin, getWorkerById);
router.post('/', protect, admin, createWorker);
router.put('/:id', protect, admin, updateWorker);
router.delete('/:id', protect, admin, deleteWorker);

module.exports = router;
