const mongoose = require('mongoose');
const dishSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    price: {
        type: Number,
        required: true,
        min: [0, 'Price Cannot be negative'],
    },
    category: {
        type: String,
        enum: ['Starters', 'Main', 'Desserts', 'Drinks'],
        required: true,
        message: '{VALUE} is not a valid category',
    },
    isVegetarian: {
        type: Boolean,
        default: false,
    },
    reviews :[{
    users: String,
    rating: {type: Number, min: 1, max: 5},
    comment: String,

    chef: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Chef' 
 }
}]


});


module.exports = mongoose.model('Dish', dishSchema);
