import { Route, Routes } from "react-router";
import "./App.css";
import HomePage from "./pages/Home/HomePage";
import CheckoutPage from "./pages/Checkout/CheckoutPage";
import Orders from "./pages/Orders/Orders";
import Tracking from "./pages/Tracking/Tracking";
import InvalidPage from "./pages/404/404";
import { useState, useEffect } from "react";
import Signup from "./pages/Login&Signup/Signup";
import Login from "./pages/Login&Signup/Login";
import apiHelper from "./utils/api";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import API_URL from "./utils/apiUrl";

function App() {
  let [cartItems, setCartItems] = useState([]);
  const { user } = useAuth();
  function fetchCartItems() {
    fetch(`${API_URL}/api/cart-items?expand=product`, {
      headers: apiHelper(),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch cart: ${res.status}`);
        }

        return res.json();
      })
      .then((data) => {
        setCartItems(data);
      })
      .catch((error) => {
        console.error(error);
        setCartItems([]);
      });
  }
  useEffect(() => {
    if (user) {
      fetchCartItems();
    }else{
      setCartItems([]);
    }
  }, [user]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage fetchCartItems={fetchCartItems} cartItems={cartItems} />
        }
      />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <CheckoutPage
              cartItems={cartItems}
              fetchCartItems={fetchCartItems}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders cartItems={cartItems} fetchCartItems={fetchCartItems} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tracking/:orderId/:productId"
        element={
          <ProtectedRoute>
            <Tracking cartItems={cartItems} />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<InvalidPage />} />
    </Routes>
  );
}

export default App;
