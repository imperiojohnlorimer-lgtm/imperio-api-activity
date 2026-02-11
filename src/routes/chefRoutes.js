const express = require('express');
const router = express.Router();
const { 
    createChef, 
    getAllChefs, 
    getChefById, 
    updateChef, 
    deleteChef } = require('../controllers/chefController');

router.post('/chefs', createChef);
router.get('/chefs', getAllChefs);
router.get('/chefs/:id', getChefById);
router.put('/chefs/:id', updateChef);
router.delete('/chefs/:id', deleteChef);

module.exports = router;
