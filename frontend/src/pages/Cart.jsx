import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

export default function Cart() {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const res = await API.get("/cart");
    setCart(res.data);
  };

  const removeItem = async (id) => {
    await API.delete(`/cart/${id}`);
    loadCart();
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = total > 0 ? 99 : 0;
  const discount = total > 10000 ? 1000 : 0;
  const grandTotal = total + delivery - discount;

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <div className="cart-page">
      <main>
        <h1>Shopping Cart</h1>

        {cart.length === 0 && <p>Your cart is empty.</p>}

        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.imageUrl} alt={item.productName} />

            <div>
              <h3>{item.productName}</h3>
              <p>₹{item.price}</p>
            </div>

            <div className="cart-qty">
              <button>-</button>
              <span>{item.quantity}</span>
              <button>+</button>
            </div>

            <strong>₹{item.price * item.quantity}</strong>

            <button className="remove-btn" onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </div>
        ))}
      </main>

      <aside className="summary-card">
        <h2>Order Summary</h2>

        <p>Subtotal <span>₹{total}</span></p>
        <p>Delivery Fee <span>₹{delivery}</span></p>
        <p>Discount <span>- ₹{discount}</span></p>

        <hr />

        <h3>Total <span>₹{grandTotal}</span></h3>

        <Link to="/checkout" className="primary-btn full">
          Proceed to Checkout
        </Link>
      </aside>
    </div>
  );
}