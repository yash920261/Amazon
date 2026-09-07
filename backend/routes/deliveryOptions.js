import express from 'express';
import deliveryOptions from '../data/deliveryOptions.js';

const router = express.Router();

router.get('/', (req, res)=>{
  const includeEstimatedTime = req.query.expand === 'estimatedDeliveryTime';
  const result = deliveryOptions.map((option)=>{
    const deliveryOption = {...option};
    if(includeEstimatedTime){
      deliveryOption.estimatedDeliveryTimeMs = Date.now() + deliveryOption.deliveryDays * 24 * 60 * 60 * 1000;
    }
    return deliveryOption;
  })
  res.status(200).json(result);
})

export default router;