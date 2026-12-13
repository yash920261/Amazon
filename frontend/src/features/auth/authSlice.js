
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API_URL from "../../utils/apiUrl";
const user = JSON.parse(localStorage.getItem("user"));

const initialState = {
  user: user || null,
  isLoggedIn: !!user,
  token: localStorage.getItem("token") || null
};

export const login = createAsyncThunk('login',async ({email, pass})=>{
  let response = await fetch(
    `${API_URL}/api/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        pass,
      }),
    }
  );

  response = await response.json();
  localStorage.setItem("token", response.token);
  localStorage.setItem("user", JSON.stringify(response.user));

  return response;
})

const userSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {

    logout: (state) => {
      localStorage.removeItem("user");
      localStorage.removeItem("token");

      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
    }
  },
  extraReducers:(builder)=>{
    builder.addCase(login.fulfilled, (state, action) =>{
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isLoggedIn = true;
    })
  }
});

export const { logout } = userSlice.actions;

export default userSlice.reducer;
