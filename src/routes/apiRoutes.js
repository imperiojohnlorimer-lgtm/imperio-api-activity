const express = require('express');
const router = express.Router();    

const authRoutes = require('./authRoutes');
const { protect } = require('../../middleware/authMiddleware');
const {
    getAllDishes,
    createDish,
    getDishById,
    updateDish,
    deleteDish,
 } = require('../controllers/dishController');

router.use('/auth', authRoutes);

router.get('/dishes', getAllDishes);

router.post('/dishes', protect, createDish);

router.get('/dishes/:id', getDishById);

router.put('/dishes/:id', protect, updateDish);

router.delete('/dishes/:id', protect, deleteDish);

module.exports = router;
