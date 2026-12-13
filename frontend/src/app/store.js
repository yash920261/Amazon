import {configureStore} from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice"
import productReducer from "../features/products/productSlice"

const store = configureStore({
  reducer:{
    cartItems : cartReducer,
    products : productReducer
  }
});

export default store;