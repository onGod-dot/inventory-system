const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
    trim: true,
    minlength: [2, "Name must be at least 2 characters"]
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    trim: true
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [0, "Price must be a positive number"]
  },
  quantity: {
    type: Number,
    default: 0,
    min: [0, "Quantity can't be negative"]
  },
  tags: {
    type: [String],
    validate: {
      validator: arr => Array.isArray(arr),
      message: "Tags must be an array"
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});


// Add indexes to improve search/filter/sort performance
ProductSchema.index({ name: 1 });       // name search
ProductSchema.index({ price: 1 });      // price range queries
ProductSchema.index({ category: 1 });   // category filtering
ProductSchema.index({ tags: 1 });       //  tag filtering 
ProductSchema.index({ category: 1, price: 1 }); //compound indexes


module.exports = mongoose.model('Product', ProductSchema);

