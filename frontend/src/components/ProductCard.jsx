import { Link } from "react-router-dom";
import API from "../api/axios";

export default function ProductCard({ product }) {
  const addToCart = async () => {
    await API.post(`/cart/add/${product.id}`);
    alert("Product added to cart");
  };

  return (
    <div className="product-card">
      {product.discount && <span className="discount">{product.discount}% OFF</span>}

      <Link to={`/products/${product.id}`}>
        <img src={product.imageUrl} alt={product.name} />
      </Link>

      <h3>{product.name}</h3>

      <div className="rating">⭐ {product.rating} <span>(120)</span></div>

      <div className="price-row">
        <strong>₹{product.price}</strong>
        <del>₹{product.oldPrice}</del>
      </div>

      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}