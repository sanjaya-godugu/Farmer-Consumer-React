import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import { useCart } from "../checkout-page/CartContext";
import { vegetables } from "../ProductPage/data";
import "./CartPage.css";
 
export default function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity } = useCart();
 
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
 
  return (
    <div className="cart-fullpage-bg">
      <div className="cart-header-row">
        <div className="cart-header-left">
          <button className="cart-back-btn" onClick={() => navigate("/")}>
            <ArrowLeft size={18} />
          </button>
          <button className="cart-title-icon" onClick={() => navigate("/cart")}>
            <ShoppingCart size={28} color="#16a34a" />
          </button>
          <span className="cart-title">Shopping Cart</span>
        </div>
        <div className="cart-header-items">{cart.length} items in your cart</div>
      </div>
      <div className="cart-main-layout">
        <div className="cart-main-left">
          <div className="cart-section">
            <div className="cart-section-head">Your Items</div>
            {cart.length === 0 ? (
              <p>No items in cart.</p>
            ) : (
              cart.map((item, idx) => (
                <div className="cart-item-card" key={item.id ?? idx}>
                  <div className="cart-item-imgbox">
                    <img src={item.image || item.img} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <div className="cart-item-title">{item.name}</div>
                    <div className="cart-item-seller">
                      {item.seller ? `by ${item.seller}` : ""}
                    </div>
                    <div className="cart-item-controls-row">
                      <span className="cart-item-controls-label">Quantity:</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => updateQuantity(item.name, -1)}
                      >
                        –
                      </button>
                      <span className="cart-qty">{item.quantity || 1}</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => updateQuantity(item.name, 1)}
                      >
                        +
                      </button>
                      <span className="cart-item-unit">{item.unit}</span>
                    </div>
                  </div>
                  <div className="cart-item-price-box">
                    <div className="cart-unit-price">{item.unitPriceText}</div>
                    <div className="cart-item-price">
                      ₹{item.price ? item.price.toFixed(2) : "0.00"}
                    </div>
                  </div>
                  <div className="cart-item-remove">
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="cart-main-right">
          <div className="cart-summary-card">
            <div className="cart-summary-head">
              <ShoppingCart size={18} className="cart-summary-icon" />
              Order Summary
            </div>
            <div className="cart-summary-row">
              <span>Subtotal ({cart.length} items)</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <span className="cart-shipping-free">FREE</span>
            </div>
            <div className="cart-summary-total-row">
              <span>Total</span>
              <span className="cart-summary-total">₹{subtotal.toFixed(2)}</span>
            </div>
            <button
              className="cart-checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout&nbsp;
              <ArrowLeft style={{ transform: "rotate(180deg)" }} size={18} />
            </button>
            <div className="cart-summary-note">
              <span className="cart-summary-secure">
                Secure checkout powered by trusted payment gateways
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}