import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import { vegetables } from "../ProductPage/data";

// HERO SLIDES
const heroSlides = [
  {
    id: 1,
    title: "Fresh Fruits Fiesta",
    subtitle: "Juicy farm-picked fruits. Save up to 20% today.",
    cta: "Shop Fruits",
    image:
      "https://t4.ftcdn.net/jpg/06/28/84/85/360_F_628848510_BSZbLFVwRkeRfGK9VxqE4lrYyic6kPMd.jpg",
  },
  {
    id: 2,
    title: "Farm Fresh Vegetables",
    subtitle: "Crunchy seasonal veggies delivered every morning.",
    cta: "Shop Vegetables",
    image:
     "https://t4.ftcdn.net/jpg/03/20/39/85/360_F_320398572_P4HHAy08qiRKI9b7GgsHDKy15qwgjlTy.jpg"
  },
  {
    id: 3,
    title: "Healthy Leafy Greens",
    subtitle: "Spinach, cabbage and more for a green plate.",
    cta: "Shop Leafy Greens",
    image:
      "https://media.istockphoto.com/id/465324667/photo/fresh-organic-vegetables-in-the-garden.jpg?s=612x612&w=0&k=20&c=14usVbxt_t5yZ004OXYSJFhwRF1MR9LGoMHvx0vnRoM=",
  },
];

function HomePage() {
  const navigate = useNavigate();

  // Carousel state
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(
      () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length),
      4000
    );
    return () => clearInterval(interval);
  }, []);

  // FLASH SALE TIMER (48 hours)
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const saleEnd = new Date();
    saleEnd.setHours(saleEnd.getHours() + 48);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = saleEnd - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Product display (no filtering)
  const flashSaleProducts = vegetables.slice(0, 7);
  const bestSellingProducts = vegetables
    .filter((p) => p.rating >= 4.5)
    .slice(0, 6);
  const exploreProducts = vegetables.slice(6, 14);

  return (
    <div className="homepage-container">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-left">
          <h3 className="hero-menu-title">Categories</h3>
          <ul className="hero-menu">
  <li>
    <button
      className="hero-menu-item"
      onClick={() => navigate("/mycards?category=all")}
    >
      All
    </button>
  </li>

  <li>
    <button
      className="hero-menu-item"
      onClick={() => navigate("/mycards?category=fruit")}
    >
      Fruits
    </button>
  </li>

  <li>
    <button
      className="hero-menu-item"
      onClick={() => navigate("/mycards?category=vegetable")}
    >
      Vegetables
    </button>
  </li>

  <li>
    <button
      className="hero-menu-item"
      onClick={() => navigate("/mycards?category=leafy")}
    >
      Leafy Vegetables
    </button>
  </li>

  <li>
    <button
      className="hero-menu-item"
      onClick={() => navigate("/mycards?category=dairy")}
    >
      Dairy
    </button>
  </li>
</ul>

        </div>

        <div className="hero-right">
          <div className="hero-carousel">
            <div
              className="hero-carousel-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {heroSlides.map((slide) => (
                <div className="hero-slide" key={slide.id}>
                  <img src={slide.image} alt={slide.title} />
                  <div className="hero-slide-content">
                    <p className="hero-tag">Fresh & Organic</p>
                    <h2>{slide.title}</h2>
                    <p className="hero-subtitle">{slide.subtitle}</p>
                    <button
                      className="green-btn"
                      onClick={() => navigate("/mycards")}
                    >
                      {slide.cta}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-dots">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  className={`hero-dot ${
                    index === currentSlide ? "active" : ""
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FLASH SALES */}
      <section className="section flash-section">
        <div className="section-header flash-header">
          <div>
            <span className="section-tag">Today’s</span>
            <div className="flash-title-row">
              <h2>Flash Sales</h2>

              <div className="flash-timer">
                <div className="timer-box">
                  <span className="timer-label">Days</span>
                  <span className="timer-value">{time.days}</span>
                </div>
                <div className="timer-box">
                  <span className="timer-label">Hours</span>
                  <span className="timer-value">{time.hours}</span>
                </div>
                <div className="timer-box">
                  <span className="timer-label">Min</span>
                  <span className="timer-value">{time.minutes}</span>
                </div>
                <div className="timer-box">
                  <span className="timer-label">Sec</span>
                  <span className="timer-value">{time.seconds}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flash-highlight-pill">
            Limited Time • Extra Discounts
          </div>
        </div>

        <div className="card-row">
          {flashSaleProducts.map((item) => {
            const originalPrice = Math.round(
              item.price / (1 - item.discount / 100)
            );

            return (
              <div className="product-card sale-card" key={item.id}>
                <span className="discount-badge">-{item.discount}%</span>

                <div className="product-image-wrapper">
                  <img src={item.image} alt={item.name} />
                </div>

                <h4 className="product-name">{item.name}</h4>
                <p className="product-qty">{item.quantity}</p>

                <div className="price-row">
                  <span className="price-new">₹{item.price}</span>
                  <span className="price-old">₹{originalPrice}</span>
                </div>

                <div className="rating-row">
                  <span className="stars">★★★★★</span>
                  <span className="rating-count">({item.ratingCount})</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BEST SELLING */}
      <section className="section best-selling-section">
        <div className="section-header">
          <div>
            <span className="section-tag">This Month</span>
            <h2>Best Selling Products</h2>
          </div>

          {/* ⭐ UPDATED: GO TO MYCARDS */}
          <button
            className="outline-btn"
            onClick={() => navigate("/mycards")}
          >
            View All
          </button>
        </div>

        <div className="card-row">
          {bestSellingProducts.map((item) => {
            const originalPrice = Math.round(
              item.price / (1 - item.discount / 100)
            );

            return (
              <div className="product-card" key={item.id}>
                <div className="product-image-wrapper">
                  <img src={item.image} alt={item.name} />
                </div>

                <h4 className="product-name">{item.name}</h4>
                <p className="product-qty">{item.quantity}</p>

                <div className="price-row">
                  <span className="price-new">₹{item.price}</span>
                  <span className="price-old">₹{originalPrice}</span>
                </div>

                <div className="rating-row">
                  <span className="stars">★★★★★</span>
                  <span className="rating-count">({item.ratingCount})</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* EXPLORE PRODUCTS */}
      <section id="explore-section" className="section explore-section">
        <div className="section-header">
          <div>
            <span className="section-tag">Our Products</span>
            <h2>Explore Our Products</h2>
          </div>
        </div>

        <div className="explore-grid">
          {exploreProducts.map((item) => {
            const originalPrice = Math.round(
              item.price / (1 - item.discount / 100)
            );

            return (
              <div className="product-card" key={item.id}>
                <div className="product-image-wrapper">
                  <img src={item.image} alt={item.name} />
                </div>

                <h4 className="product-name">{item.name}</h4>
                <p className="product-qty">{item.quantity}</p>

                <div className="price-row">
                  <span className="price-new">₹{item.price}</span>
                  <span className="price-old">₹{originalPrice}</span>
                </div>

                <div className="rating-row">
                  <span className="stars">★★★★★</span>
                  <span className="rating-count">({item.ratingCount})</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="center-btn">

          {/* ⭐ UPDATED: GO TO MYCARDS */}
          <button
            className="green-btn view-all-btn"
            onClick={() => navigate("/mycards")}
          >
            View All Products
          </button>

        </div>
      </section>

      {/* FEATURES */}
      <section className="section features-section">
        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Free and Fast Delivery</h3>
          <p>Free delivery for all orders over ₹199</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📞</div>
          <h3>24/7 Customer Service</h3>
          <p>Friendly 24/7 customer support</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💰</div>
          <h3>Money Back Guarantee</h3>
          <p>We return money within 30 days</p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
