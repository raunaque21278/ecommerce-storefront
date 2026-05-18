import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    address: "",
    paymentMethod: "Razorpay",
  });

  const loadCart = async () => {
    const res = await API.get("/cart");
    setCart(res.data);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = total > 0 ? 99 : 0;
  const discount = total > 10000 ? 1000 : 0;
  const grandTotal = total + delivery - discount;

  const handlePayment = async (e) => {
    e.preventDefault();

    const paymentRes = await API.post("/payments/create", {
      amount: grandTotal,
      method: form.paymentMethod,
    });

    await API.post("/payments/verify", {
      paymentId: paymentRes.data.paymentId,
    });

    const orderRes = await API.post("/orders", {
      ...form,
      totalAmount: grandTotal,
      paymentStatus: "PAID",
      orderStatus: "PLACED",
    });

    navigate(`/success/${orderRes.data.id}`);
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <div className="checkout-page">
      <form className="checkout-form" onSubmit={handlePayment}>
        <h1>Checkout</h1>

        <div className="steps">
          <span>1 Shipping</span>
          <span className="active">2 Payment</span>
          <span>3 Review</span>
        </div>

        <label>Full Name</label>
        <input
          required
          placeholder="Enter full name"
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
        />

        <label>Email</label>
        <input
          required
          type="email"
          placeholder="Enter email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label>Address</label>
        <textarea
          required
          placeholder="Enter shipping address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <h3>Select Payment Method</h3>

        {["Razorpay", "Stripe", "UPI", "Cash on Delivery"].map((method) => (
          <label className="payment-option" key={method}>
            <input
              type="radio"
              name="payment"
              checked={form.paymentMethod === method}
              onChange={() => setForm({ ...form, paymentMethod: method })}
            />
            {method}
          </label>
        ))}

        <button className="primary-btn">Pay Securely ₹{grandTotal}</button>
      </form>

      <aside className="summary-card">
        <h2>Cart Summary</h2>

        {cart.map((item) => (
          <p key={item.id}>
            {item.productName}
            <span>₹{item.price}</span>
          </p>
        ))}

        <hr />

        <p>Subtotal <span>₹{total}</span></p>
        <p>Delivery <span>₹{delivery}</span></p>
        <p>Discount <span>- ₹{discount}</span></p>

        <h3>Total <span>₹{grandTotal}</span></h3>
      </aside>
    </div>
  );
}