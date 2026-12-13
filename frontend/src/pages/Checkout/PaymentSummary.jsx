import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import apiHelper from "../../utils/api";
import API_URL from "../../utils/apiUrl";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartItems } from "../../features/cart/cartSlice";

function PaymentSummary() {
  let navigate = useNavigate();
  let cartItems = useSelector(state => state.cartItems.cartItems);
  let [paymentSummary, setPaymentSummary] = useState([]);
  let dispatch = useDispatch();

  useEffect(() => {
    fetch(`${API_URL}/api/payment-summary`, {
      headers: apiHelper(),
    })
      .then((res) => res.json())
      .then((res) => {
        setPaymentSummary(res);
      });
  }, [cartItems]);

  function handleOrder() {
    fetch(`${API_URL}/api/orders`, {
      method: "POST",
      headers: apiHelper()
    }).then(() => {
      dispatch(fetchCartItems());
      navigate("/orders");
    });
  }
  return (
    <div className="payment-summary">
      <div className="payment-summary-title">Order Summary</div>

      <div className="payment-summary-row">
        <div>Items ({paymentSummary.totalItems}):</div>
        <div className="payment-summary-money">
          ${(paymentSummary.productCostCents / 100).toFixed(2)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Shipping & handling:</div>
        <div className="payment-summary-money">
          ${(paymentSummary.shippingCostCents / 100).toFixed(2)}
        </div>
      </div>

      <div className="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div className="payment-summary-money">
          ${(paymentSummary.totalCostBeforeTaxCents / 100).toFixed(2)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div className="payment-summary-money">
          ${(paymentSummary.taxCents / 100).toFixed(2)}
        </div>
      </div>

      <div className="payment-summary-row total-row">
        <div>Order total:</div>
        <div className="payment-summary-money">
          ${(paymentSummary.totalCostCents / 100).toFixed(2)}
        </div>
      </div>

      <button
        className="place-order-button button-primary"
        onClick={handleOrder}
      >
        Place your order
      </button>
    </div>
  );
}

export default PaymentSummary;
