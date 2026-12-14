import { Link, useParams } from "react-router";
import Header from "../../components/Header";
import "./Tracking.css";
import { useEffect } from "react";
import dayjs from "dayjs";
import API_URL from "../../utils/apiUrl";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrderById } from "../../features/orders/orderSlice";
function Tracking() {
  const params = useParams();
  let dispatch = useDispatch();
  const { orderId, productId } = params;

  let order = useSelector(state=> state.orders.selectedOrder);

  useEffect(() => {
    dispatch(fetchOrderById({orderId}));
  }, [orderId, dispatch]);

  if (!order) return null;

  let matchingProduct = order.products.find((product) => {
    return product.productId === productId;
  });

  const { product } = matchingProduct;

  let totalDeliveryTimeMs =
    matchingProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  let timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  let deliveryProgressPercent =
    (timePassedMs / totalDeliveryTimeMs) * 100 > 100
      ? 100
      : (timePassedMs / totalDeliveryTimeMs) * 100;

  let isPreparing = deliveryProgressPercent < 33 ? true : false;
  let isShipping =
    deliveryProgressPercent >= 33 && deliveryProgressPercent < 100
      ? true
      : false;
  let isDelivered = deliveryProgressPercent >= 100 ? true : false;

  return (
    <>
      <title>Tracking</title>
      <Header/>

      <div className="tracking-main">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            {deliveryProgressPercent >= 100 ? "Delivered On" : "Arriving On"}{" "}
            {dayjs(matchingProduct.estimatedDeliveryTimeMs).format(
              "dddd, MMMM d",
            )}
          </div>

          <div className="product-info">{product.name}</div>

          <div className="product-info">
            Quantity: {matchingProduct.quantity}
          </div>

          <img className="product-image" src={`${API_URL}/${product.image}`} />

          <div className="progress-labels-container">
            <div
              className={`progress-label ${isPreparing && "current-status"}`}
            >
              Preparing
            </div>
            <div className={`progress-label ${isShipping && "current-status"}`}>
              Shipped
            </div>
            <div
              className={`progress-label ${isDelivered && "current-status"}`}
            >
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${deliveryProgressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Tracking;
