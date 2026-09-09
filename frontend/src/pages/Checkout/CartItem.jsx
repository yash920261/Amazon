import { useState } from "react";
import DeliveryOptions from "./DeliveryOptions";
import dayjs from "dayjs";
import apiHelper from "../../utils/api";
import API_URL from "../../utils/apiUrl";

function CartItem({ cartItem, fetchCartItems, deliveryOptions }) {
  const { product } = cartItem;
  let [updQuantity, setUpdQuantity] = useState(cartItem.quantity);
  let [isUpdating, setUpdating] = useState(false);
  let selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
    return deliveryOption.id === cartItem.deliveryOptionId;
  });

  function deleteCartItem() {
    fetch(`${API_URL}/api/cart-items/${product.id}`, {
      method: "DELETE",
      headers: apiHelper(),
      body: JSON.stringify({
        productId: product.id,
      }),
    }).then(() => {
      fetchCartItems();
    });
  }

  function updateQuantity(){
    fetch(`${API_URL}/api/cart-items/${product.id}`,{
      method:"PUT",
      headers:apiHelper(),
      body: JSON.stringify({
        quantity : Number(updQuantity)
      })
    }).then(()=>{
      fetchCartItems();
    });
  }

  function handleUpdate() {
    if (isUpdating) {
      if(updQuantity == cartItem.quantity || updQuantity == 0){
        setUpdating(false);
      }else{
        updateQuantity();
        setUpdating(false);
      }
    } else {
      setUpdating(true);
    }
  }
  return (
    <div key={product.id} className="cart-item-container">
      <div className="delivery-date">
        Delivery date:{" "}
        {selectedDeliveryOption &&
          dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
            "dddd, MMMM D",
          )}
      </div>

      <div className="cart-item-details-grid">
        <img className="cart-product-image" src={`${API_URL}/${product.image}`} />

        <div className="cart-item-details">
          <div className="product-name">{product.name}</div>
          <div className="product-price">
            ${(product.priceCents / 100).toFixed(2)}
          </div>
          <div className="product-quantity">
            <span>
              Quantity:{" "}
              {isUpdating && <input type="text" style={{ width: "30px" }} value={updQuantity} onChange={(e)=>{setUpdQuantity(e.target.value)}}/>}
              <span className="quantity-label">{cartItem.quantity}</span>
            </span>
            <span
              className="update-quantity-link link-primary"
              onClick={handleUpdate}
            >
              Update
            </span>
            <span
              className="delete-quantity-link link-primary"
              onClick={deleteCartItem}
            >
              Delete
            </span>
          </div>
        </div>

        <DeliveryOptions
          deliveryOptions={deliveryOptions}
          product={product}
          cartItem={cartItem}
          fetchCartItems={fetchCartItems}
        />
      </div>
    </div>
  );
}

export default CartItem;
