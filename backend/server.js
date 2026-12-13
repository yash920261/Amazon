import express from 'express';  
import cors from 'cors';
import path from "path";
import { fileURLToPath } from "url";
import productRoutes from './routes/products.js';
import cartRoutes from './routes/cart.js';
import deliveryOptionRoutes from './routes/deliveryOptions.js';
import ordersRoutes from './routes/orders.js'
import paymentSummaryRoutes from './routes/paymentSummary.js';
import authRoutes from './routes/auth.js'
import connectDB from './config/db.js';
import dotenv from 'dotenv';
dotenv.config();
const app = express();

app.use(cors({
  // origin: process.env.FRONTEND_URL,
  // credentials: true,
}));
app.use(express.json());
app.use(
  "/images",
  express.static('images')
);

app.use('/api/products', productRoutes)
app.use('/api/delivery-options', deliveryOptionRoutes);
app.use('/api/cart-items', cartRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/payment-summary', paymentSummaryRoutes)

app.use('/api/auth', authRoutes);

async function startServers(){
  await connectDB();
  const PORT = process.env.PORT || 5600;
  app.listen(PORT, ()=>{
    console.log("Server running on port 5600");
  })
}

startServers();

