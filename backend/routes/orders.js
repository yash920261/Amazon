import express from "express";
import deliveryOptions from "../data/deliveryOptions.js";
import auth from "../middleware/authMiddleware.js";
import { getOrdersById, getOrdersByOrderId, insertOrder } from "../controllers/orderController.js";
import { getProductById } from "../controllers/productController.js";
import { deleteCartItems, getCartByUserId } from "../controllers/cartController.js";
const router = express.Router();

router.get("/", auth, async (req, res) => {
  const includeProductInfo = req.query.expand === "products";
  const userId = req.userId;

  const userOrders = await getOrdersById(userId);

  const result = await Promise.all(
    userOrders.map(async(ordered)=>{
      if(!includeProductInfo){
        return ordered;
      }
      const products = await Promise.all(
        ordered.products.map(async(productItem)=>{
          return {
            ...productItem,
            product: await getProductById(productItem.productId)
          }

        })
      );
      return {
        ...ordered,
        products
      };
    })
  );

  res.status(200).json(result);
});

router.get("/:orderId", auth, async (req, res) => {
  const orderId = req.params.orderId;
  const userId = req.userId;
  const isProductIncluded = req.query.expand === "products";

  const order = await getOrdersByOrderId(userId, orderId);

  if (isProductIncluded) {
    order.products = await Promise.all(
      order.products.map(async (item) => {
        const { productId } = item;
        const product = await getProductById(productId);
        return {
          ...item,
          product
        };
      })
    );
  }

  res.status(200).json(order);
});

router.post("/", auth, async (req, res) => {
  const userId = req.userId;

  const userCart = await getCartByUserId(userId);

  let totalCostCents = 0;

  function findEstimatedDeliveryTime(deliveryDays) {
    return Date.now() + deliveryDays * 24 * 60 * 60 * 1000;
  }

  const items = [];

  for (const item of userCart) {
    const {
      productId,
      quantity,
      deliveryOptionId
    } = item;

    const product = await getProductById(productId);

    const deliveryOption = deliveryOptions.find(
      (option) => option.id === deliveryOptionId
    );

    totalCostCents += quantity * product.priceCents;

    totalCostCents += deliveryOption.priceCents;

    const deliveryTime = findEstimatedDeliveryTime(
      deliveryOption.deliveryDays
    );

    items.push({
      productId,
      quantity,
      estimatedDeliveryTimeMs: deliveryTime
    });
  }

  const newOrder = {
    id: crypto.randomUUID(),
    userId,
    orderTimeMs: Date.now(),
    totalCostCents,
    products: items
  };

  await insertOrder(newOrder);

  await deleteCartItems(userId);

  res.status(201).json(newOrder);
});

export default router;
