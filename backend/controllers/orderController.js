import Order from "../models/Order.js";

export async function getOrdersById(userId) {
  const result = await Order.find({userId}).sort({ orderTimeMs: -1 }).lean();
  return result;
}

export async function getOrdersByOrderId(userId, orderId) {
  const result = await Order.findOne({userId, id: orderId}).lean();
  return result;
}

export async function insertOrder(item) {
  let newItem = await Order.create(item);
  newItem = newItem.toObject();
  return newItem;
}