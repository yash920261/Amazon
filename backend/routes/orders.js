import express from "express";
import cart from "../data/cart.js";
import orders from "../data/orders.js";
import products from "../data/products.js";
import deliveryOptions from "../data/deliveryOptions.js";
import auth from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/", auth, (req, res) => {
  const includeProductInfo = req.query.expand === "products";
  const userId = req.userId;

  const userOrders = orders.filter((order)=>{
    return order.userId === userId;
  })

  const result = userOrders.map((ordered) => {
    const order = { ...ordered };
    if (includeProductInfo) {
      order.products = order.products.map((productItem) => {
        const productem = { ...productItem };
        productem.product = products.find((item) => {
          return item.id === productem.productId;
        });
        return productem;
      });
    }
    return order;
  });

  res.status(200).json(result);
});

router.get("/:orderId", auth, (req, res) => {
  const orderId = req.params.orderId;
  const userId = req.userId;
  const isProductIncluded = req.query.expand === "products";

  const order = orders.find((order) => {
    return order.userId===userId && order.id === orderId;
  });

  if (isProductIncluded) {
    order.products = order.products.map((item) => {
      const { productId } = item;
      item.product = products.find((product) => {
        return product.id === productId;
      });
      return item;
    });
  }

  res.status(200).json(order);
});

router.post("/",auth, (req, res)=>{
  const userId = req.userId;
  let userCart = cart.filter((item)=>{
    return item.userId === userId;
  })
  let totalCostCents = 0
  userCart.forEach((item)=>{
    const {productId} = item;
    let product = products.find((productem)=>{
      return productem.id === productId;
    })
    totalCostCents += (item.quantity * product.priceCents);
  })

  function findEstimatedDeliveryTime(delivryDays){
    return Date.now() + delivryDays * 24 * 60 * 60 * 1000;
  }

  let items = userCart.map((item)=>{
    const {productId, quantity, deliveryOptionId} = item;
    let deliveryOption = deliveryOptions.find((option)=>{
      return option.id === deliveryOptionId;
    })
    let deliveryTime = findEstimatedDeliveryTime(deliveryOption.deliveryDays);

    return {
      productId,
      quantity, 
      estimatedDeliveryTimeMs : deliveryTime
    }
  })


  let newOrder = {
    id: crypto.randomUUID(),
    userId, 
    orderTimeMs : Date.now(),
    totalCostCents,
    products : items
  }

  orders.unshift(newOrder);
  for (let i = cart.length - 1; i >= 0; i--) {
    if (cart[i].userId === userId) {
      cart.splice(i, 1);
    }
  }
  res.status(200).send();
})

export default router;
