import mongoose from 'mongoose';

// 1. Define the sub-document schema for items inside the order
const orderProductSchema = new mongoose.Schema({
  productId: {
    type: String, 
    required: true,
    ref: 'Product' 
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1']
  },
  estimatedDeliveryTimeMs: {
    type: Number, 
    required: true
  }
}, { _id: false }); 

const orderSchema = new mongoose.Schema({
  id: {
    type: String, 
    required: true,
    unique: true,
    index: true
  },
  userId: {
    type: String,
    required: true,
    index: true
  },
  orderTimeMs: {
    type: Number, 
    required: true,
    default: () => Date.now() 
  },
  totalCostCents: {
    type: Number,
    required: true,
    min: [0, 'Total cost cannot be negative']
  },
  products: {
    type: [orderProductSchema], 
    validate: [val => val.length > 0, 'An order must contain at least one product']
  }
}, {
  timestamps: true 
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
