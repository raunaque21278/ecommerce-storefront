import { useEffect, useState } from "react";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");

  const loadProducts = async () => {
    const res = await API.get(category ? `/products?category=${category}` : "/products");
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, [category]);

  return (
    <div className="products-page">
      <aside className="filters">
        <h3>Filters</h3>

        <label>Categories</label>
        {["Electronics", "Fashion", "Shoes", "Watches", "Accessories"].map((cat) => (
          <div className="checkbox-row" key={cat}>
            <input
              type="radio"
              name="category"
              onChange={() => setCategory(cat)}
            />
            <span>{cat}</span>
          </div>
        ))}

        <button onClick={() => setCategory("")}>Clear Filters</button>
      </aside>

      <main className="products-main">
        <div className="products-top">
          <div>
            <p>Home / Products</p>
            <h1>All Products</h1>
            <span>Showing {products.length} products</span>
          </div>

          <select>
            <option>Sort by: Popularity</option>
            <option>Price Low to High</option>
            <option>Price High to Low</option>
          </select>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </main>
    </div>
  );
}