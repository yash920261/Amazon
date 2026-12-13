import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import API_URL from "../../utils/apiUrl";
import apiHelper from "../../utils/api";

const initialState = {
  products : []
}

export const fetchProducts = createAsyncThunk("fetchProducts", async({search}, thunkAPI)=>{
    let url = search ? `${API_URL}/api/products?search=${search}` : `${API_URL}/api/products`
    let response = await fetch(url, {
      headers: apiHelper()
    });
    response = await response.json();

    return response;
})

const productSlice = createSlice({
  name : "products",
  initialState,
  reducers:{},
  extraReducers:(builder)=>{
    builder.addCase(fetchProducts.fulfilled, (state, action)=>{
      state.products = action.payload;
    })
  }
});


export default productSlice.reducer;