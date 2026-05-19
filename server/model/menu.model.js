const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true },
    description: { type: String, default: '' },
    price:       { type: Number, required: true },
    category:    { type: String, default: 'Main Dish' },
    photo:       { type: String, default: null },
    available:   { type: Boolean, default: true },
  },
  { collection: 'menu-items' }
);

module.exports = mongoose.model('MenuItem', MenuItemSchema);