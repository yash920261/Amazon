import { Fragment, useEffect, useState } from "react";
import dayjs from "dayjs";
import Header from "../../components/Header";
import "./Orders.css";
import { Link } from "react-router";
import apiHelper from "../../utils/api";
import API_URL from "../../utils/apiUrl";
import { useDispatch } from "react-redux";
import { fetchCartItems } from "../../features/cart/cartSlice";

function Orders() {
  let [orders, setOrders] = useState([]);
  let dispatch = useDispatch();

  useEffect(() => {
    fetch(`${API_URL}/api/orders?expand=products`, {
      headers: apiHelper(),
    })
      .then((res) => res.json())
      .then((res) => {
        setOrders(res);
      });
  }, []);

  return (
    <>
      <title>Orders</title>
      <Header />

      <div className="order-main">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">
                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>{dayjs(order.orderTimeMs).format("MMMM, D")}</div>
                    </div>
                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>${(order.totalCostCents / 100).toFixed(2)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{order.id}</div>
                  </div>
                </div>

                <div className="order-details-grid">
                  {order.products.map((orderedItems) => {
                    let { product } = orderedItems;

                    function buyAgain() {
                      fetch(`${API_URL}/api/cart-items`, {
                        method: "POST",
                        headers: apiHelper(),
                        body: JSON.stringify({
                          productId: product.id,
                          quantity: 1,
                        }),
                      }).then(() => {
                        dispatch(fetchCartItems());
                      });
                    }
                    return (
                      <Fragment key={orderedItems.productId}>
                        <div className="order-product-image-container">
                          <img src={`${API_URL}/${product.image}`} />
                        </div>

                        <div className="product-details">
                          <div className="product-name">{product.name}</div>
                          <div className="product-delivery-date">
                            Arriving on:{" "}
                            {dayjs(orderedItems.estimatedDeliveryTimeMs).format(
                              "MMMM, D",
                            )}
                          </div>
                          <div className="product-quantity">
                            Quantity: {orderedItems.quantity}
                          </div>
                          <button
                            className="buy-again-button button-primary"
                            onClick={buyAgain}
                          >
                            <img
                              className="buy-again-icon"
                              src={`${API_URL}/images/icons/buy-again.png`}
                            />
                            <span className="buy-again-message">
                              Buy it again
                            </span>
                          </button>
                        </div>

                        <div className="product-actions">
                          <Link to={`/tracking/${order.id}/${product.id}`}>
                            <button className="track-package-button button-secondary">
                              Track package
                            </button>
                          </Link>
                        </div>
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Orders;
