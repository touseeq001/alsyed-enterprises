const express = require('express');
const { createService, getServices, getServiceById, updateService, deleteService, uploadServiceImage } = require('../controllers/serviceController');
const protect = require('../middleware/auth');
const admin = require('../middleware/admin');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/', getServices);
router.get('/:id', getServiceById);
router.post('/', protect, admin, createService);
router.post('/:id/upload', protect, admin, upload.single('image'), uploadServiceImage);
router.put('/:id', protect, admin, updateService);
router.delete('/:id', protect, admin, deleteService);

module.exports = router;
