import { Link, useNavigate } from "react-router";
import "./Header.css";
import { useState } from "react";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
function Header({ cartItems }) {
  let [search, setSearch] = useState("");
  let [suggestions, setSuggestions] = useState([]);
  let [showSugg, setShowSugg] = useState(false);
  let navigate = useNavigate();
  let { user, logout } = useAuth();

  useEffect(() => {
    if (!search) {
      setSuggestions([]);
      return;
    }
    const timeoutId = setTimeout(() => {
      fetch(`http://localhost:5600/api/products/?search=${search}&limit=5`)
        .then((res) => res.json())
        .then((data) => {
          setSuggestions(data);
        });
    }, 300);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [search]);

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
          <img className="amazon-logo" src="/images/amazon-logo-white.png" />
          <img
            className="amazon-mobile-logo"
            src="/images/amazon-mobile-logo-white.png"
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
              <img className="suggestion-image" src={product.image} />

              <span>{product.name}</span>
            </div>
          ))}
        </div>

        <button className="search-button" onClick={handleSearch}>
          <img className="search-icon" src="/images/icons/search-icon.png" />
        </button>
      </div>

      <div className="amazon-header-right-section">
        <div>
          {user ? (
            <div className="account-section">
              <span className="returns-text">Hello, {user.name}</span>

              <button className="logout-button" onClick={logout}>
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
            <img className="cart-icon" src="/images/icons/cart-icon.png" />
            <div className="cart-quantity">{calcCartquantity()}</div>
            <div className="cart-text">Cart</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
