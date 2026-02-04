const { get } = require('mongoose');
const dish = require('../models/dishModel');

const getAllDishes = async (req, res) => {
    try {
        const dishes = await dish.find({});
        res.status(200).json(dishes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createDish = async (req, res) => {
    try {
        const dish = await Dish.findbyId(req.params.id);
        if (!dish) return res.status(404).json({ message: 'Dish not found' });
        res.status(200).json(dish);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDishById = async (req, res) => {
    try {
        const dish = await Dish.findbyId(req.params.id);
        if (!dish) return res.status(404).json({ message: 'Dish not found' });
        res.status(200).json(dish);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateDish = async (req, res) => {
    try {
        const dish = await Dish.findbyIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        if (!dish) return res.status(404).json({ message: 'Dish not found' });
        res.status(200).json(dish);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteDish = async (req, res) => {
    try {
        const dish = await Dish.findbyIdAndDelete(req.params.id);
        if (!dish) return res.status(404).json({ message: 'Dish not found' });
        res.status(200).json({ message: 'Dish deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = {
    getAllDishes,
    createDish,
    getDishById,
    updateDish,
    deleteDish,
};
