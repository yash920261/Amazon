import dayjs from "dayjs";
import apiHelper from "../../utils/api";
import API_URL from "../../utils/apiUrl";
import { useDispatch } from "react-redux";
import { fetchCartItems } from "../../features/cart/cartSlice";

function DeliveryOptions({deliveryOptions, product, cartItem}) {
  let dispatch = useDispatch();
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>

      {deliveryOptions.map((deliveryOption) => {
        function updateDeliveryOption(){
          fetch(`${API_URL}/api/cart-items/${cartItem.productId}`,{
            method:'PUT',
            headers: apiHelper(),
            body: JSON.stringify({
              deliveryOptionId : deliveryOption.id
            })
          }).then(()=>{
            dispatch(fetchCartItems());
          });

        }

        return (
          <div key={deliveryOption.id} className="delivery-option" >
            <input
              type="radio"
              onChange={updateDeliveryOption}
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              className="delivery-option-input"
              name={`delivery-option-${product.id}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D",
                )}
              </div>
              <div className="delivery-option-price">
                {deliveryOption.priceCents === 0
                  ? "FREE Shipping"
                  : `${(deliveryOption.priceCents / 100).toFixed(2)} - Shipping`}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DeliveryOptions;
