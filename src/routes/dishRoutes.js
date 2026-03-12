const express = require('express');
const router = express.Router();
const {
  getDishes,
  getDishById,
  createDish,
  updateDish,
  deleteDish
} = require('../controllers/dishController');

const { protect, authorize } = require('../middleware/authMiddleware');

// ANYONE can view dishes
router.get('/', getDishes);
router.get('/:id', getDishById);

// ONLY Admins and Managers can create dishes
router.post('/', protect, authorize('admin', 'manager'), createDish);

// ONLY Admins and Managers can update dishes
router.put('/:id', protect, authorize('admin', 'manager'), updateDish);

// ONLY Admins can delete dishes
router.delete('/:id', protect, authorize('admin'), deleteDish);

module.exports = router;
