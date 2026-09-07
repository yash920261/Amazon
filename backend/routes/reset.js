import express from 'express'
import cart from '../data/cart.js';
import orders from '../data/orders.js';

import defaultCart from '../defaultData/defaultCart.js';
import defaultOrders from '../defaultData/defaultOrders.js';

const router = express.Router();

router.get('/', (req, res)=>{
  cart.length = 0;
  cart.push(...defaultCart);

  orders.length = 0;
  orders.push(...defaultOrders);
  res.status(200).send();
})

export default router;