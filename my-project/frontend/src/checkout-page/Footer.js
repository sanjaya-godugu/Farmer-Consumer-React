import "./Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="footer-main">
      <div className="footer-row">

        <div className="footer-column">
          <h3>Farmers to Consumers</h3>
          <p>
            Connecting farmers directly with consumers for fresh produce 
            and fair prices.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/homepage">Home</Link></li>
            <li><Link to="/mycards">Shop</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/checkout">Checkout</Link></li>
            
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>Email: support@farmers2consumers.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <div className="footer-social">
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-linkedin-in"></i>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 Farmers to Consumers. All Rights Reserved.
      </div>
    </div>
  );
}
