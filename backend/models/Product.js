import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
   name: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  priceCents: {
    type: Number,
    required: true
  },

  keywords: {
    type: [String],
    default: []
  },

  rating: {
    stars: Number,
    count: Number
  }
});

const Products = mongoose.model("Product", productSchema);

export default Products;