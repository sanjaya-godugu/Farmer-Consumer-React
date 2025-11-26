import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../checkout-page/CartContext";
import { vegetables } from "./data";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = vegetables.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: 60 }}>
        <h2>Product not found</h2>
        <p>The product you're looking for does not exist.</p>
        <button onClick={() => navigate(-1)} style={{ padding: "8px 14px" }}>
          Go Back
        </button>
      </div>
    );
  }

  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 900);
  };

  const renderStars = (stars) => {
    const full = Math.floor(stars);
    const half = stars % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return (
      <>
        {Array.from({ length: full }).map((_, i) => (
          <span key={`f-${i}`} className="star filled">
            ★
          </span>
        ))}
        {half && (
          <span className="star half" key="half">
            ★
          </span>
        )}
        {Array.from({ length: empty }).map((_, i) => (
          <span key={`e-${i}`} className="star empty">
            ★
          </span>
        ))}
      </>
    );
  };

  const discountedPrice = (product.price * (100 - (product.discount || 0))) / 100;

  return (
    <div className="veg-page">
      <style>{`
        .veg-page {
          background: linear-gradient(135deg, #f7fff8, #eaffea);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: "Poppins", sans-serif;
          padding: 40px 20px 60px;
        }

        .veg-card {
          display: flex;
          flex-direction: row;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0px 8px 25px rgba(0, 0, 0, 0.08);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          max-width: 1000px;
          width: 100%;
          margin-bottom: 40px;
        }

        .veg-card:hover {
          box-shadow: 0px 12px 30px rgba(0, 0, 0, 0.15);
        }

        .veg-image-section {
          flex: 1;
          background: #f0fff2;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px;
        }

        .veg-image {
          width: 85%;
          height: auto;
          max-height: 420px;
          object-fit: cover;
          border-radius: 16px;
          transition: transform 0.4s ease;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
        }

        .veg-image:hover {
          transform: scale(1.3);
        }

        .veg-details-section {
          flex: 1.2;
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .veg-name {
          font-size: 2.2rem;
          font-weight: 600;
          color: #1b3d1b;
          margin-bottom: 10px;
          text-transform: capitalize;
        }

        .veg-rating {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
        }

        .stars {
          display: flex;
          font-size: 1.3rem;
        }

        .star {
          margin-right: 3px;
        }

        .filled {
          color: #ffd43b;
        }

        .half {
          color: #ffe28a;
        }

        .empty {
          color: #dcdcdc;
        }

        .rating-text {
          margin-left: 10px;
          font-size: 1rem;
          color: #555;
        }

        .veg-description {
          color: #444;
          line-height: 1.6;
          margin-bottom: 25px;
          font-size: 1rem;
        }

        .veg-price-row {
          display: flex;
          align-items: baseline;
          gap: 12px;
          margin-bottom: 25px;
          flex-wrap: wrap;
        }

        .discounted-price {
          font-size: 1.8rem;
          color: #28a745;
          font-weight: 700;
        }

        .original-price {
          text-decoration: line-through;
          color: #888;
          font-size: 1rem;
        }

        .offer-tag {
          background: #d1ffd8;
          color: #28a745;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 600;
        }

        .add-btn {
          background: linear-gradient(135deg, #28a745, #5ad66f);
          color: white;
          border: none;
          padding: 14px 22px;
          font-size: 1.05rem;
          border-radius: 12px;
          cursor: pointer;
          transition: transform 0.25s, box-shadow 0.25s;
          font-weight: 600;
          width: 260px;
        }

        .add-btn:hover {
          background: linear-gradient(135deg, #218838, #46c35f);
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(34, 139, 34, 0.12);
        }

        .added {
          background: #34d058 !important;
        }

        .delivery-info {
          margin-top: 18px;
          color: #333;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .reviews-section {
          background: #ffffff;
          width: 100%;
          max-width: 1000px;
          border-radius: 20px;
          box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.07);
          padding: 30px;
        }

        .reviews-section h2 {
          color: #1b3d1b;
          font-size: 1.6rem;
          margin-bottom: 20px;
          border-left: 5px solid #28a745;
          padding-left: 10px;
        }

        .review-card {
          background: #f6fff7;
          border-radius: 12px;
          padding: 15px 20px;
          margin-bottom: 15px;
          box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.05);
          transition: transform 0.15s ease;
        }

        .review-card:hover {
          transform: scale(1.1);
        }

        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .review-comment {
          margin-top: 8px;
          color: #444;
          font-size: 0.95rem;
          font-style: italic;
        }

        /* responsive */
        @media (max-width: 900px) {
          .veg-card {
            flex-direction: column;
            text-align: center;
          }
          .veg-details-section {
            padding: 25px;
          }
          .veg-name {
            font-size: 1.8rem;
          }
          .discounted-price {
            font-size: 1.5rem;
          }
          .add-btn {
            width: 100%;
          }
          .reviews-section {
            width: 90%;
          }
          .veg-image {
            max-height: 320px;
            width: 90%;
          }
        }
      `}</style>

      <div className="veg-card">
        <div className="veg-image-section">
          <img
            src={product.image || product.image_url}
            alt={product.name}
            className="veg-image"
          />
        </div>

        <div className="veg-details-section">
          <div>
            <h1 className="veg-name">{product.name}</h1>

            <div className="veg-rating">
              <div className="stars">{renderStars(product.rating || 0)}</div>
              <span className="rating-text">
                {product.rating ?? "0.0"} ★ ({product.ratingCount ?? 0} ratings)
              </span>
            </div>

            <p className="veg-description">{product.description ?? "No description available."}</p>

            <div className="veg-price-row">
              <span className="discounted-price">₹{discountedPrice.toFixed(2)}</span>
              <span className="original-price">₹{product.price}</span>
              <span className="offer-tag">{product.discount ?? 0}% OFF</span>
            </div>
          </div>

          <div>
            <button
              className={`add-btn ${added ? "added" : ""}`}
              onClick={handleAddToCart}
            >
              {added ? "✅ Added to Cart" : "🛒 Add to Cart"}
            </button>

            <div className="delivery-info">
              <p>🚚 Free delivery on orders above ₹299</p>
              <p>📦 Fresh stock – harvested today!</p>
            </div>
          </div>
        </div>
      </div>

      {/* REVIEWS SECTION */}
      <div className="reviews-section">
        <h2>Customer Reviews</h2>
        {Array.isArray(product.reviews) && product.reviews.length > 0 ? (
          product.reviews.map((r, i) => (
            <div key={i} className="review-card">
              <div className="review-header">
                <strong>{r.user}</strong>
                <div className="review-stars">{renderStars(r.stars || r.rating || 0)}</div>
              </div>
              <p className="review-comment">“{r.comment}”</p>
            </div>
          ))
        ) : (
          <p style={{ color: "#666" }}>No reviews yet for this product.</p>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
