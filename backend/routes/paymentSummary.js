import express from 'express';
import cart from '../data/cart.js';
import products from '../data/products.js'
import deliveryOptions from '../data/deliveryOptions.js'
import auth from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', auth, (req, res)=>{
  const userId = req.userId;
  let totalItems = 0;
  let productCostCents = 0;
  let shippingCostCents = 0;
  let totalCostBeforeTaxCents = 0;
  let taxCents = 0;
  let totalCostCents = 0;
  let userCart = cart.filter((item)=>{
    return item.userId === userId;
  })
  userCart.forEach((item)=>{
    const product = products.find((productItem)=>{
      return productItem.id === item.productId;
    });
    const delOption = deliveryOptions.find((option)=>{
      return option.id === item.deliveryOptionId;
    })
    totalItems+=item.quantity;
    productCostCents += (item.quantity*product.priceCents);
    shippingCostCents += delOption.priceCents;
  });

  totalCostBeforeTaxCents += (productCostCents + shippingCostCents);
  taxCents = totalCostBeforeTaxCents * 0.1;
  totalCostCents += (totalCostBeforeTaxCents + taxCents);

  res.status(200).json({
    totalItems,
    productCostCents,
    shippingCostCents,
    totalCostBeforeTaxCents,
    taxCents,
    totalCostCents
  })

})

export default router;