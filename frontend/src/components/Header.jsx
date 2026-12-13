import { Link, useNavigate } from "react-router";
import "./Header.css";
import { useState } from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { fetchCartItems, emptyCart } from "../features/cart/cartSlice";
import API_URL from "../utils/apiUrl";
import { logout } from "../features/auth/authSlice";
function Header() {
  let [search, setSearch] = useState("");
  let [suggestions, setSuggestions] = useState([]);
  let [showSugg, setShowSugg] = useState(false);
  let navigate = useNavigate();
  let dispatch = useDispatch();
  let { user } = useSelector(state => state.auth);

  const cartItems = useSelector(
    (state) => state.cartItems.cartItems
  );

  useEffect(() => {
    if (!search) {
      setSuggestions([]);
      return;
    }
    const timeoutId = setTimeout(() => {
      fetch(`${API_URL}/api/products/?search=${search}&limit=5`)
        .then((res) => res.json())
        .then((data) => {
          setSuggestions(data);
        });
    }, 300);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [search]);
  useEffect(() => {
    if (user) {
      dispatch(fetchCartItems());
    }else{
      dispatch(emptyCart())
    }
  }, [user, dispatch]);

  function calcCartquantity() {
    let cartQuantity = 0;
    cartItems.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });
    return cartQuantity;
  }

  function handleSearch() {
    navigate(`/?search=${search}`);
  }

  return (
    <div className="amazon-header">
      <div className="amazon-header-left-section">
        <Link to="/" className="header-link">
          <img className="amazon-logo" src={`${API_URL}/images/amazon-logo-white.png`} />
          <img
            className="amazon-mobile-logo"
            src={`${API_URL}/images/amazon-mobile-logo-white.png`}
          />
        </Link>
      </div>

      <div className="amazon-header-middle-section">
        <input
          className="search-bar"
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setShowSugg(true);
          }}
        />

        <div
          className={`search-suggestions ${
            showSugg && suggestions.length > 0
              ? "show-suggestions"
              : "hide-suggestions"
          }`}
        >
          {suggestions.map((product) => (
            <div
              key={product.id}
              className="search-suggestion"
              onClick={() => {
                setSearch(product.name);
                setShowSugg(false);
                navigate(`/?search=${encodeURIComponent(product.name)}`);
              }}
            >
              <img className="suggestion-image" src={`${API_URL}/${product.image}`} />

              <span>{product.name}</span>
            </div>
          ))}
        </div>

        <button className="search-button" onClick={handleSearch}>
          <img className="search-icon" src={`${API_URL}/images/icons/search-icon.png`} />
        </button>
      </div>

      <div className="amazon-header-right-section">
        <div>
          {user ? (
            <div className="account-section">
              <span className="returns-text">Hello, {user.name}</span>

              <button className="logout-button" onClick={() => dispatch(logout())}>
                Sign Out
              </button>
            </div>
          ) : (
            <Link className="orders-link header-link" to="/login">
              <span className="returns-text">Hello, sign in</span>

              <span className="orders-text">Account & Lists</span>
            </Link>
          )}
        </div>

        <div className="returner">
          <Link className="orders-link header-link" to="/orders">
            <span className="returns-text">Returns</span>
            <span className="orders-text">& Orders</span>
          </Link>

          <Link className="cart-link header-link" to="/checkout">
            <img className="cart-icon" src={`${API_URL}/images/icons/cart-icon.png`} />
            <div className="cart-quantity">{calcCartquantity()}</div>
            <div className="cart-text">Cart</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
