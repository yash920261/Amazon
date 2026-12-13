import { Route, Routes } from "react-router";
import "./App.css";
import HomePage from "./pages/Home/HomePage";
import CheckoutPage from "./pages/Checkout/CheckoutPage";
import Orders from "./pages/Orders/Orders";
import Tracking from "./pages/Tracking/Tracking";
import InvalidPage from "./pages/404/404";
import Signup from "./pages/Login&Signup/Signup";
import Login from "./pages/Login&Signup/Login";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
 
  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage />
        }
      />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders/>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tracking/:orderId/:productId"
        element={
          <ProtectedRoute>
            <Tracking />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<InvalidPage />} />
    </Routes>
  );
}

export default App;
