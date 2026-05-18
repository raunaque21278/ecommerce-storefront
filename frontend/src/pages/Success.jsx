import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/axios";

export default function Success() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  const loadOrder = async () => {
    const res = await API.get(`/orders/${id}`);
    setOrder(res.data);
  };

  useEffect(() => {
    loadOrder();
  }, [id]);

  if (!order) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>Payment Successful!</h1>
        <p>Thank you for your order. Your payment has been processed successfully.</p>

        <div className="order-box">
          <p>Order ID <strong>#ORD{order.id}</strong></p>
          <p>Amount Paid <strong>₹{order.totalAmount}</strong></p>
          <p>Payment Method <strong>{order.paymentMethod}</strong></p>
          <p>Status <strong>{order.paymentStatus}</strong></p>
        </div>

        <Link to="/" className="primary-btn">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}