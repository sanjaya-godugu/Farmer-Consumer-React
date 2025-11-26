import React, { useState } from "react";
import { useCart } from "../checkout-page/CartContext";
import './App.css';

export default function CheckoutPage() {
  const { cart } = useCart();
  const [payment, setPayment] = useState("bank");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    country: "India",
    streetAddress: "",
    city: "",
    state: "",
    pinCode: "",
    phone: "",
    email: "",
    orderNotes: "",
  });
  const [savedData, setSavedData] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = () => {
    for (const key of [
      "firstName", "lastName", "country", "streetAddress",
      "city", "state", "pinCode", "phone", "email"
    ]) {
      if (!formData[key]) {
        alert(`Please enter your ${key.replace(/([A-Z])/g, " $1")}`);
        return;
      }
    }
    setSavedData({ ...formData, paymentMethod: payment });
    alert("Order placed successfully! Your address is saved.");
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <main className="main-bg">
      <div className="checkout-container">
        <header className="checkout-header">
          <h2>Farmers to Consumers</h2>
          <p>Complete your order details</p>
        </header>

        <div className="checkout-content">
          <div className="checkout-form">
            <form onSubmit={(e) => e.preventDefault()}>
              <h3>Billing details</h3>

              <div className="form-row">
                <div>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <select name="country" value={formData.country} onChange={handleInputChange} required>
                <option>India</option>
                <option>USA</option>
                <option>UK</option>
              </select>

              <input
                type="text"
                name="streetAddress"
                placeholder="Street address"
                value={formData.streetAddress}
                onChange={handleInputChange}
                required
              />

              <div className="form-row">
                <div>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div>
                  <input
                    type="text"
                    name="pinCode"
                    placeholder="Pincode"
                    value={formData.pinCode}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleInputChange}
                required
              />

              <textarea
                name="orderNotes"
                placeholder="Order notes (optional)"
                value={formData.orderNotes}
                onChange={handleInputChange}
                style={{ minHeight: "80px" }}
              />
            </form>

            {savedData && (
              <div className="saved-address-box">
                <strong>Saved address:</strong><br />
                {savedData.firstName} {savedData.lastName}<br />
                {savedData.streetAddress}<br />
                {savedData.city}, {savedData.state}, {savedData.pinCode}<br />
                {savedData.country}<br />
                {savedData.phone}<br />
                {savedData.email}
              </div>
            )}
          </div>

          <div className="order-summary">
            <h3>Your order</h3>
            <table className="order-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, idx) => (
                  <tr key={item.id ?? idx}>
                    <td>{item.name} × {item.quantity}</td>
                    <td>₹{item.price ? item.price.toFixed(2) : "0.00"}</td>
                  </tr>
                ))}
                <tr>
                  <td className="bold">Subtotal</td>
                  <td className="bold">₹{subtotal.toFixed(2)}</td>
                </tr>
                <tr>
                  <td>Shipping</td>
                  <td>Free shipping</td>
                </tr>
                <tr>
                  <td className="bold">Total</td>
                  <td className="bold">₹{subtotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            <fieldset className="payments">
              <legend>Payment Method</legend>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="bank"
                  checked={payment === "bank"}
                  onChange={() => setPayment("bank")}
                /> Direct bank transfer
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={payment === "card"}
                  onChange={() => setPayment("card")}
                /> Credit / Debit Card
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="check"
                  checked={payment === "check"}
                  onChange={() => setPayment("check")}
                /> Check payments
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={payment === "cod"}
                  onChange={() => setPayment("cod")}
                /> Cash on delivery
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={payment === "upi"}
                  onChange={() => setPayment("upi")}
                /> UPI
              </label>
            </fieldset>

            <button className="place-order" onClick={handlePlaceOrder}>
              Place order
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
