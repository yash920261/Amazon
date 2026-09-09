import Products from "../models/Product.js";

export async function getAllProducts(){
  const result = await Products.find({}).lean();
  return result;
}

export async function getProductsByName(searchName){
  const result = await Products.find({name: { $regex: searchName, $options: 'i' }}).lean();
  return result;
}

export async function getProductById(productId){
  const result = await Products.findOne({id:productId}).lean();
  return result;
}