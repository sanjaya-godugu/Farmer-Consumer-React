import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import DashboardHeader from "./checkout-page/DashboardHeader";
import CheckoutPage from "./checkout-page/CheckoutPage";
import CartPage from "./checkout-page/CartPage";
import Footer from "./checkout-page/Footer";
import AuthPage from "./Authentication/AuthPage";
import Profile from "./Authentication/Profile";
import MyCards from "./ProductPage/MyCards";
import ProductDetails from "./ProductPage/ProductDetails";
import { CartProvider } from "./checkout-page/CartContext";
import "./checkout-page/App.css";
import "./Authentication/AuthPage.css";
import UserDashboard from "./UserDashboard/UserDashboard";
import HomePage from "./HomePage/HomePage";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ⭐ FIX: Ensure login page shows when no token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
  }, []);

  const hideHeaderFooterRoutes = ["/login", "/signup"];
  const showHeaderFooter = !hideHeaderFooterRoutes.includes(location.pathname);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <CartProvider>
      <div className="App">
        
        {/* Header */}
        {showHeaderFooter && <DashboardHeader />}

        {/* Main Content */}
        <main className={showHeaderFooter ? "main-bg" : ""}>
          <Routes>

            {/* Root → Login (if not logged in) OR HomePage */}
            <Route
              path="/"
              element={
                isLoggedIn ? <Navigate to="/homepage" /> : <Navigate to="/login" />
              }
            />

            {/* Login */}
            <Route
              path="/login"
              element={
                !isLoggedIn ? (
                  <AuthPage isLogin={true} setIsLoggedIn={setIsLoggedIn} />
                ) : (
                  <Navigate to="/homepage" />
                )
              }
            />

            {/* Signup */}
            <Route
              path="/signup"
              element={
                !isLoggedIn ? (
                  <AuthPage isLogin={false} setIsLoggedIn={setIsLoggedIn} />
                ) : (
                  <Navigate to="/homepage" />
                )
              }
            />

            {/* Home Page */}
            <Route
              path="/homepage"
              element={
                isLoggedIn ? <HomePage /> : <Navigate to="/login" />
              }
            />

            {/* MyCards */}
            <Route
              path="/mycards"
              element={
                isLoggedIn ? (
                  <MyCards setIsLoggedIn={setIsLoggedIn} />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            {/* Profile */}
            <Route
              path="/profile"
              element={isLoggedIn ? <Profile /> : <Navigate to="/login" />}
            />

            {/* Cart */}
            <Route
              path="/cart"
              element={isLoggedIn ? <CartPage /> : <Navigate to="/login" />}
            />

            {/* Checkout */}
            <Route
              path="/checkout"
              element={isLoggedIn ? <CheckoutPage /> : <Navigate to="/login" />}
            />

            {/* Product Details */}
            <Route
              path="/product/:id"
              element={
                isLoggedIn ? <ProductDetails /> : <Navigate to="/login" />
              }
            />

            {/* User Dashboard */}
            <Route
              path="/user-dashboard"
              element={
                isLoggedIn ? (
                  <UserDashboard onLogout={handleLogout} />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
          </Routes>
        </main>

        {/* Footer */}
        {showHeaderFooter && (
          <footer className="footer">
            <div className="footer-container">
              <Footer />
            </div>
          </footer>
        )}
      </div>
    </CartProvider>
  );
}

export default App;
