const Chef = require('../models/chefModel');


const createChef = async (req, res) => {
  try {
    console.log('Incoming body:', req.body); 
    const chef = await Chef.create(req.body);
    res.status(201).json(chef);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};



const getAllChefs = async (req, res) => {
  try {
    const chefs = await Chef.find({});
    res.status(200).json(chefs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getChefById = async (req, res) => {
  try {
    const chef = await Chef.findById(req.params.id);
    if (!chef) return res.status(404).json({ message: 'Chef not found' });
    res.status(200).json(chef);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const updateChef = async (req, res) => {
  try {
    const chef = await Chef.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!chef) return res.status(404).json({ message: 'Chef not found' });
    res.status(200).json(chef);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const deleteChef = async (req, res) => {
  try {
    const chef = await Chef.findByIdAndDelete(req.params.id);
    if (!chef) return res.status(404).json({ message: 'Chef not found' });
    res.status(200).json({ message: 'Chef deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createChef, getAllChefs, getChefById, updateChef, deleteChef };
