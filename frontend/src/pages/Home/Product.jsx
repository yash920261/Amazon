import { useRef, useState } from "react";
import apiHelper from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";
import API_URL from "../../utils/apiUrl";

function Product({ product, fetchCartItems }) {
  let [quantity, setQuantity] = useState(1);
  let [isAdded, setAdded] = useState(false);
  let navigate = useNavigate();
  let {user} = useAuth();
  let timer = useRef(null);

  function handleQuantity(e){
    setQuantity(Number(e.target.value));
  }
  function addedIconToggle(){
    setAdded(true);

    clearTimeout(timer.current);

    timer.current = setTimeout(()=>{
      setAdded(false);
    },2000);
  }

  function addProduct(productId){
    if(!user){
      navigate('/login');
      return;
    }
    fetch(`${API_URL}/api/cart-items`,{
      method: "POST",
      headers: apiHelper(),
      body: JSON.stringify({
        productId,
        quantity
      })
    }).then(res=>res.json())  
    .then(()=>{
      addedIconToggle();
      fetchCartItems();
    })
  }

  return (
    <div className="product-container">
      <div className="product-image-container">
        <img className="product-image" src={`${API_URL}/${product.image}`} />
      </div>

      <div className="product-name limit-text-to-2-lines">{product.name}</div>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src={`${API_URL}/images/ratings/rating-${product.rating.stars * 10}.png`}
        />
        <div className="product-rating-count link-primary">
          {product.rating.count}
        </div>
      </div>

      <div className="product-price">
        ${(product.priceCents / 100).toFixed(2)}
      </div>

      <div className="product-quantity-container">
        <select onChange={handleQuantity} value={quantity}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="product-spacer"></div>

      <div className={`added-to-cart ${isAdded ? 'visible' : ''}`}>
        <img src={`${API_URL}/images/icons/checkmark.png`} />
        Added
      </div>

      <button className="add-to-cart-button button-primary"
      onClick={()=>{addProduct(product.id)}}
      >Add to Cart</button>
    </div>
  );
}

export default Product;
