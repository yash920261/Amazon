import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  productId: {
    type: String, 
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 1
  },
  deliveryOptionId: {
    type: String,
    required: true,
    default: "1"
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

const Cart = mongoose.model('cart', cartSchema);

export default Cart;