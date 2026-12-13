import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API_URL from "../../utils/apiUrl";
import apiHelper from "../../utils/api";

export const fetchCartItems = createAsyncThunk("fetchCartItems", async()=>{
  let response = await fetch(`${API_URL}/api/cart-items?expand=product`, {
    headers: apiHelper(),
  })
  response = await response.json();
  return response;
})

export const addToCart = createAsyncThunk("addToCart", async({productId, quantity}, thunkAPI)=>{
  let response = await fetch(`${API_URL}/api/cart-items`,{
    method: "POST",
    headers: apiHelper(),
    body: JSON.stringify({
      productId,
      quantity
    })
  });
  response = await response.json();
  await thunkAPI.dispatch(fetchCartItems());
  return response;
})

export const deleteItem = createAsyncThunk("deleteItem", async({productId}, thunkAPI)=>{
  await fetch(`${API_URL}/api/cart-items/${productId}`,{
    method: "DELETE",
    headers: apiHelper(),
  });
  await thunkAPI.dispatch(fetchCartItems());
})

export const updateItem = createAsyncThunk("updateItem", async({productId, quantity}, thunkAPI)=>{
  let response = await fetch(`${API_URL}/api/cart-items/${productId}`,{
    method: "PUT",
    headers: apiHelper(),
    body: JSON.stringify({
      quantity,
    })
  });
  response = await response.json();
  await thunkAPI.dispatch(fetchCartItems());
  return response;
})

const initialState = {
  cartItems : []
};

const cartSlice = createSlice({
  name : 'cartItems',
  initialState,
  reducers:{
    emptyCart: (state)=>{
      state.cartItems = [];
    }
  },
  extraReducers:(builder)=>{
    builder.addCase(fetchCartItems.fulfilled,(state, action)=>{
      state.cartItems = action.payload;
    })
    
  }
});
export const { emptyCart } = cartSlice.actions;

export default cartSlice.reducer;