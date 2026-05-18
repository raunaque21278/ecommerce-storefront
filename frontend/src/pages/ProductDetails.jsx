import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const loadProduct = async () => {
    const res = await API.get(`/products/${id}`);
    setProduct(res.data);
  };

  const addToCart = async () => {
    await API.post(`/cart/add/${id}`);
    alert("Added to cart");
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (!product) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="details-page">
      <div className="details-image">
        <img src={product.imageUrl} alt={product.name} />
      </div>

      <div className="details-info">
        <p>Home / {product.category}</p>
        <h1>{product.name}</h1>

        <div className="rating">⭐ {product.rating} | 500+ sold</div>

        <h2>
          ₹{product.price} <del>₹{product.oldPrice}</del>
          <span>{product.discount}% OFF</span>
        </h2>

        <p>{product.description}</p>

        <div className="colors">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="quantity">
          <button>-</button>
          <span>1</span>
          <button>+</button>
        </div>

        <div className="details-buttons">
          <button onClick={addToCart} className="secondary-btn">Add to Cart</button>
          <button onClick={addToCart} className="primary-btn">Buy Now</button>
        </div>

        <div className="tabs">
          <button>Description</button>
          <button>Specifications</button>
          <button>Reviews</button>
        </div>
      </div>
    </div>
  );
}