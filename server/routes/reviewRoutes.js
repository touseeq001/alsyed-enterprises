const express = require('express');
const { createReview, getReviews, getPendingReviews, approveReview, deleteReview } = require('../controllers/reviewController');
const protect = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.post('/', protect, createReview);
router.get('/', getReviews);
router.get('/pending', protect, admin, getPendingReviews);
router.put('/:id/approve', protect, admin, approveReview);
router.delete('/:id', protect, admin, deleteReview);

module.exports = router;
