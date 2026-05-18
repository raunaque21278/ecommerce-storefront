import { useEffect, useState } from "react";
import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data.slice(0, 4));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content">
          <span className="tag">Best Online Store</span>
          <h1>Upgrade Your Shopping Experience</h1>
          <p>
            Discover 500+ premium products with secure checkout, fast delivery,
            and real-time cart management.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="primary-btn">Shop Now</Link>
            <Link to="/products" className="secondary-btn">View Deals</Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb"
            alt="Headphones"
          />
          <div className="floating-card">
            <h3>500+</h3>
            <p>Products</p>
          </div>
        </div>
      </section>

      <section className="features">
        <div><Truck /> <span>Free Shipping</span></div>
        <div><ShieldCheck /> <span>Secure Payments</span></div>
        <div><RotateCcw /> <span>Easy Returns</span></div>
        <div><Headphones /> <span>24/7 Support</span></div>
      </section>

      <section className="section-header">
        <h2>Shop by Categories</h2>
        <Link to="/products">View All</Link>
      </section>

      <div className="categories">
        {["Electronics", "Fashion", "Shoes", "Watches", "Accessories"].map((cat) => (
          <Link to="/products" className="category-card" key={cat}>
            <div className="category-img">🛒</div>
            <h3>{cat}</h3>
            <p>120+ Products</p>
          </Link>
        ))}
      </div>

      <section className="section-header">
        <h2>Featured Products</h2>
        <Link to="/products">View All</Link>
      </section>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>

      <section className="deal-banner">
        <div>
          <h2>Deal of the Day</h2>
          <h1>08 : 45 : 30</h1>
          <p>HRS &nbsp; MINS &nbsp; SECS</p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1"
          alt="Airpods"
        />

        <div>
          <h3>Apple AirPods Pro</h3>
          <p>Active Noise Cancellation</p>
          <h2>₹18,499 <del>₹24,900</del></h2>
          <button>Buy Now</button>
        </div>
      </section>
    </div>
  );
}