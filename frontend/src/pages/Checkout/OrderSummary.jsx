import { useState, useEffect } from "react";
import CartItem from "./CartItem";
import apiHelper from "../../utils/api";
import API_URL from "../../utils/apiUrl";
function OrderSummary({ cartItems, fetchCartItems }) {
  let [deliveryOptions, setDeliveryOptions] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/delivery-options?expand=estimatedDeliveryTime`, {
      headers: apiHelper(),
    })
      .then((res) => res.json())
      .then((res) => {
        setDeliveryOptions(res);
      });
  }, []);
  return (
    <div className="order-summary">
      {cartItems &&
        cartItems.map((cartItem) => {
          return (
            <CartItem
              key={cartItem.productId}
              cartItem={cartItem}
              fetchCartItems={fetchCartItems}
              deliveryOptions={deliveryOptions}
            />
          );
        })}
    </div>
  );
}

export default OrderSummary;
