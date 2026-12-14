import { Fragment, useEffect } from "react";
import dayjs from "dayjs";
import Header from "../../components/Header";
import "./Orders.css";
import { Link } from "react-router";
import API_URL from "../../utils/apiUrl";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";
import { fetchOrders } from "../../features/orders/orderSlice";

function Orders() {
  let orders = useSelector(state => state.orders.orders);
  let dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchOrders());
  }, [orders, dispatch]);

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
                      dispatch(addToCart({productId : product.id, quantity : 1}));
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
