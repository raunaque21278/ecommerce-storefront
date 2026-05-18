import { Link } from "react-router-dom";
import { ShoppingCart, Search, Heart, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span>🛍</span> E-Shop
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Categories</Link>
        <Link to="/products">Deals</Link>
        <Link to="/admin">Admin</Link>
      </div>

      <div className="search-box">
        <Search size={17} />
        <input placeholder="Search products..." />
      </div>

      <div className="nav-icons">
        <Heart size={20} />
        <Link to="/cart">
          <ShoppingCart size={20} />
        </Link>
        <User size={20} />
      </div>

      <button className="signup-btn">Sign Up</button>
    </nav>
  );
}