const express = require('express');
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadCategoryImage
} = require('../controllers/categoryController');

const protect = require('../middleware/auth');
const admin = require('../middleware/admin');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/', getCategories);

router.post('/', protect, admin, createCategory);

router.post(
  '/:id/upload',
  protect,
  admin,
  upload.single('image'),
  uploadCategoryImage
);

router.put('/:id', protect, admin, updateCategory);

router.delete('/:id', protect, admin, deleteCategory);

module.exports = router;