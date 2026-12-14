import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import API_URL from "../../utils/apiUrl"
import apiHelper from "../../utils/api"
import { fetchCartItems } from "../cart/cartSlice"
const initialState = {
  orders :[],
  selectedOrder: null
}

export const fetchOrders = createAsyncThunk("fetchOrders" , async()=>{
  let response = await fetch(`${API_URL}/api/orders?expand=products`, {
    headers: apiHelper(),
  });
  response = await response.json();
  return response;
})
export const fetchOrderById = createAsyncThunk("fetchOrderById", async({orderId})=>{
  let response = await fetch(`${API_URL}/api/orders/${orderId}?expand=products`, {
    headers: apiHelper(),
  });
  response = await response.json();
  return response;
})

export const postOrder = createAsyncThunk('postOrder', async(_, thunkAPI)=>{
  let response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: apiHelper()
  })
  response = await response.json();
  await thunkAPI.dispatch(fetchCartItems());
  await thunkAPI.dispatch(fetchOrders());
  return response;
});

const orderSlice = createSlice({
  name : 'orders',
  initialState,
  extraReducers:(builder)=>{
    builder.addCase(fetchOrders.fulfilled, (state, actions)=>{
      state.orders = actions.payload;
    })
    builder.addCase(fetchOrderById.fulfilled, (state, action)=>{
      state.orders.selectedOrder = action.payload;
    })
  }
})

export default orderSlice.reducer;