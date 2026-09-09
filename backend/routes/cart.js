import express from 'express';
import auth from '../middleware/authMiddleware.js';
import { deleteCartItem, getCartByUserId, getCartItemByProductId, insertCartItem, updateCartItem } from '../controllers/cartController.js';
import Products from '../models/product.js';
import { getProductById } from '../controllers/productController.js';
const router = express.Router();

router.get('/', auth , async (req, res)=>{
  const isProductIncluded = req.query.expand;
  const userId = req.userId;
  let userCart = await getCartByUserId(userId);
  
  const result = await Promise.all(userCart.map(async (cartItem)=>{
    const item = {...cartItem};
    if(isProductIncluded){
      const {productId} = item;
      const productem =  await getProductById(productId);
      item.product = productem;
    }

    return item;
  }));
  res.status(200).json(result);
});

router.post('/', auth, async (req, res) => {
  const { productId, quantity } = req.body;

  const userId = req.userId;
  const parsedQuantity = Number(quantity);

  if (!Number.isFinite(parsedQuantity) || parsedQuantity < 1) {
    return res.status(400).json({
      message: "Invalid quantity"
    });
  }

  const existingItem = await getCartItemByProductId(userId, productId);

  if (existingItem) {
    const updatedItem = await updateCartItem(
      userId,
      productId,
      existingItem.quantity + parsedQuantity
    );

    return res.status(200).json(updatedItem);
  }

  const newItem = {
    userId,
    productId,
    quantity: parsedQuantity,
    deliveryOptionId: "1"
  };

  const result = await insertCartItem(newItem);

  res.status(201).json(result);
});

router.put('/:productId', auth, async (req, res)=>{
  const {productId} = req.params;
  const {quantity, deliveryOptionId} = req.body;
  const userId = req.userId;
  const product = await updateCartItem(userId, productId, quantity, deliveryOptionId);
  
  res.status(200).json({
    productId,
    quantity,
    deliveryOptionId
  })
})

router.delete('/:productId', auth, async (req, res)=>{
  const {productId} = req.params;
  const userId = req.userId;
  const index = await deleteCartItem(userId, productId);

  res.status(204).send();
})



export default router;