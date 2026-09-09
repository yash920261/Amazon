import { Link } from "react-router";
import "./CheckoutPage.css";
import "./Checkout-header.css";
import OrderSummary from "./OrderSummary";
import PaymentSummary from "./PaymentSummary";
import API_URL from "../../utils/apiUrl";

function CheckoutPage({ cartItems, fetchCartItems }) {

  let totalQuantity=0;
  cartItems.forEach((item)=>{
    totalQuantity += item.quantity;
  });

  return (
    <>
      <title>Checkout</title>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <Link to="/">
              <img className="amazon-logo" src={`${API_URL}/images/amazon-logo.png`} />
              <img
                className="amazon-mobile-logo"
                src={`${API_URL}/images/amazon-mobile-logo.png`}
              />
            </Link>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <Link className="return-to-home-link" href="amazon.html">
              {totalQuantity} items
            </Link>
            )
          </div>

          <div className="checkout-header-right-section">
            <img src={`${API_URL}/images/icons/checkout-lock-icon.png`} />
          </div>
        </div>
      </div>

      <div className="checkout-main">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cartItems={cartItems} fetchCartItems={fetchCartItems} fetc/>

          <PaymentSummary cartItems={cartItems} fetchCartItems={fetchCartItems} />
        </div>
      </div>
    </>
  );
}

export default CheckoutPage;
