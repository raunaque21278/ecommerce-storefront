import { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const loadData = async () => {
    const productRes = await API.get("/products");
    const orderRes = await API.get("/orders");

    setProducts(productRes.data);
    setOrders(orderRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <h2>E-Shop Admin</h2>
        <p>Dashboard</p>
        <p>Products</p>
        <p>Orders</p>
        <p>Customers</p>
        <p>Payments</p>
      </aside>

      <main className="admin-main">
        <h1>Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Products</p>
            <h2>{products.length}</h2>
          </div>

          <div className="stat-card">
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
          </div>

          <div className="stat-card">
            <p>Total Revenue</p>
            <h2>₹{revenue}</h2>
          </div>

          <div className="stat-card">
            <p>Customers</p>
            <h2>8756</h2>
          </div>
        </div>

        <div className="admin-table">
          <h2>Recent Orders</h2>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#ORD{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>₹{order.totalAmount}</td>
                  <td>{order.paymentMethod}</td>
                  <td>
                    <span className="status">{order.orderStatus}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}