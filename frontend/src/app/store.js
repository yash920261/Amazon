import {configureStore} from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice"
import productReducer from "../features/products/productSlice"
import authReducer from "../features/auth/authSlice"
import orderReducer from "../features/orders/orderSlice"
const store = configureStore({
  reducer:{
    cartItems : cartReducer,
    products : productReducer,
    auth : authReducer,
    orders : orderReducer
  }
});

export default store;