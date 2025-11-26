import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaUserCircle,
  FaShoppingCart,
  FaSearch
} from "react-icons/fa";
import { useCart } from "../checkout-page/CartContext";
import "./DashboardHeader.css";

const getInitialAuth = () => Boolean(localStorage.getItem("isLoggedIn"));

const DashboardHeader = () => {
  const navigate = useNavigate();
  const { cart } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(getInitialAuth());

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/mycards?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <header className="navbar">
      <div className="navbar-row-lg">
        {/* Site Name */}
        <div className="navbar-left-lg">
          <span
            className="navbar-title-lg"
            onClick={() => navigate("/mycards")}
            style={{ cursor: "pointer" }}
          >
            Farmers to Consumers
          </span>
        </div>

        {/* Search */}
        <div className="navbar-middle-lg">
          <form className="navbar-search-lg" onSubmit={handleSearchSubmit}>
            <input
              className="navbar-search-input-lg"
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <button
              className="navbar-search-btn-lg"
              aria-label="Search"
              type="submit"
            >
              <FaSearch />
            </button>
          </form>
        </div>

        {/* Right Side Icons */}
        <div className="navbar-right-lg">
          {/* Notification Icon */}
          <button className="navbar-icon-lg" aria-label="Notifications">
            <FaBell />
            <span className="notify-dot-lg"></span>
          </button>

          {/* Cart Icon */}
          <button
            className="cart-icon-lg"
            aria-label="Shopping Cart"
            onClick={() => navigate("/cart")}
            style={{ position: "relative" }}
          >
            <FaShoppingCart />
            {cart.length > 0 && (
              <span
                className="cart-badge-lg"
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  background: "#ff0000",
                  color: "#fff",
                  borderRadius: "50%",
                  fontSize: "12px",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cart.length}
              </span>
            )}
          </button>

          {/* Profile Icon */}
          <button
            className="navbar-icon-lg"
            aria-label="Profile"
            onClick={() => navigate("/user-dashboard")}
            style={{ fontSize: "2.4rem" }}
          >
            <FaUserCircle />
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;