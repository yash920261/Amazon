import express from "express";
import products from "../data/products.js";
const router = express.Router();

router.get('/', (req, res)=>{
  const search = req.query.search?.toLowerCase();
  const limit = req.query.limit;

  let result = search ? products.filter((product)=>{
    return product.name.toLowerCase().includes(search);
  }): products;

  if(limit){
    result = result.slice(0, limit);
  }


  res.status(200).json(result);
})

export default router;