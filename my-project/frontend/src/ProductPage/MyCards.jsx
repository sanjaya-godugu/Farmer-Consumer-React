import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { vegetables } from "./data";
import { useCart } from "../checkout-page/CartContext";

function MyCards() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const { addToCart } = useCart();
  const cardRefs = useRef({});

  // ⭐ Read category from ?category=fruit etc.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get("category");
    const search = params.get("search");

    if (categoryParam) setCategory(categoryParam);
    if (search) setSearchTerm(search);
  }, [location.search]);

  // ⭐ Filtering logic
  const filteredProducts = vegetables.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      category && category !== "all"
        ? item.category === category
        : true;

    const matchesPrice =
      priceFilter === "<50"
        ? item.price < 50
        : priceFilter === "<100"
        ? item.price < 100
        : true;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div style={{ padding: "20px", position: "relative" }}>
      <div style={{ display: "flex" }}>
        
        {/* UPDATED SIDEBAR WIDTH & CLEANER LOOK */}
        <aside
          style={{
            width: "180px",
            backgroundColor: "#f8f8f8",
            borderRadius: "10px",
            padding: "15px",
            marginRight: "15px",
          }}
        >
          <h3 style={{ marginBottom: "10px" }}>Categories</h3>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              navigate(`/mycards?category=${e.target.value}`);
            }}
            style={{
              padding: "8px",
              borderRadius: "5px",
              width: "100%",
              marginBottom: "20px",
            }}
          >
            <option value="all">All</option>
            <option value="fruit">Fruits</option>
            <option value="vegetable">Vegetables</option>
            <option value="leafy">Leafy Vegetables</option>
            <option value="dairy">Dairy</option>
          </select>

          <h3 style={{ marginBottom: "10px" }}>Price</h3>

          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            style={{
              padding: "8px",
              borderRadius: "5px",
              width: "100%",
            }}
          >
            <option value="">All</option>
            <option value="<50">Less than ₹50</option>
            <option value="<100">Less than ₹100</option>
          </select>
        </aside>

        {/* UPDATED GRID + CARD SIZE */}
        <main
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "15px",
            flex: 1,
            position: "relative",
          }}
        >
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (cardRefs.current[index] = el)}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "10px",
                backgroundColor: "#fff",
                textAlign: "center",
                boxShadow: "0 0 5px #e5e5e5",
                cursor: "pointer",
              }}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "6px",
                }}
              />

              <h4 style={{ fontSize: "16px",fontWeight:"400", marginBottom: "4px" }}>
                {product.name}
              </h4>
              <p style={{ margin: "0", color: "#1b891b", fontWeight: "bold" }}>
                ₹{product.price}
              </p>
              <p style={{ margin: "3px 0 8px 0", color: "#555" }}>
                {product.quantity}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                style={{
                  marginTop: "8px",
                  padding: "8px",
                  width: "100%",
                  border: "none",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}

export default MyCards;
