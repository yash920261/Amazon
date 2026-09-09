import express from "express";
import { getAllProducts, getProductsByName } from "../controllers/productController.js";
const router = express.Router();

router.get('/', async (req, res)=>{
  
  const searchName = req.query.search?.toLowerCase();
  const limit = req.query.limit;
  let result;
  if(!searchName){
    result = await getAllProducts();
  }else{
    result = await getProductsByName(searchName);
  }
  res.status(200).json(result);
})

export default router;