import Cart from "../models/Cart.js";

export async function getCartByUserId(userId) {
  const result = await Cart.find({ userId: userId }).sort({createdAt : -1}).lean();
  return result;
}

export async function insertCartItem(item) {
  let newItem = await Cart.create(item);
  newItem = newItem.toObject();
  return newItem;
}

export async function getCartItemByProductId(userId, productId) {
  const result = await Cart.findOne({
    userId: userId,
    productId: productId,
  }).lean();

  return result;
}

export async function updateCartItem(userId, productId, newQuantity, deliveryOptionId) {
  const updateFields = {};

  if (newQuantity !== undefined) {
    updateFields.quantity = newQuantity;
  }
  
  if (deliveryOptionId !== undefined) {
    updateFields.deliveryOptionId = deliveryOptionId;
  }
  let result = await Cart.findOneAndUpdate(
    {
      userId,
      productId,
    },
    {
      $set: updateFields
    },
    { returnDocument: "after" }
  ).lean();

  return {
    productId,
    quantity : result.quantity,
    deliveryOptionId: result.deliveryOptionId
  };
}

export async function deleteCartItem(userId, productId){
  const result = await Cart.findOneAndDelete({
    userId,
    productId
  }).lean();
  return result;
}
export async function deleteCartItems(userId){
  let result = await Cart.deleteMany({
    userId,
  });
  
  return result;
}