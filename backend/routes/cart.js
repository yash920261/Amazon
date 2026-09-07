import express from 'express';
import cart from '../data/cart.js';
import products from '../data/products.js';
import auth from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/', auth ,(req, res)=>{
  const isProductIncluded = req.query.expand;
  const userId = req.userId;
  let userCart = cart.filter((item)=>{
    return item.userId === userId;
  })
  const result = userCart.map((cartItem)=>{
    const item = {...cartItem};
    if(isProductIncluded){
      const {productId} = item;
      item.product =products.find((product)=>{
        return product.id === productId;  
      })
    }

    return item;
  });
  res.status(200).json(result);
});

router.post('/', auth, (req, res)=>{
  const {productId, quantity} = req.body;
  const userId = req.userId;
  
  const newitem = {
    userId,
    productId,
    quantity : Number(quantity), 
    deliveryOptionId : "1"
  }

  cart.unshift(newitem);

  res.status(200).json({
    userId,
    productId,
    quantity : Number(quantity), 
    deliveryOptionId : "1"
  })
})

router.put('/:productId', auth, (req, res)=>{
  const {productId} = req.params;
  const {quantity, deliveryOptionId} = req.body;
  const userId = req.userId;
  const product = cart.find((item)=>{
    return item.userId === userId && item.productId === productId;
  })
  if(quantity && product.quantity != quantity){
    product.quantity = quantity;
  }
  if(deliveryOptionId && product.deliveryOptionId != deliveryOptionId){
    product.deliveryOptionId = deliveryOptionId;
  }
  
  res.status(200).json({
    productId,
    quantity,
    deliveryOptionId
  })
})

router.delete('/:productId', auth, (req, res)=>{
  const {productId} = req.params;
  const userId = req.userId;
  const index = cart.findIndex((item)=>{
    return item.userId === userId && item.productId === productId;
  })

  cart.splice(index, 1);

  res.status(204).send();
})



export default router;