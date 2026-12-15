
"use client";

import { useEffect, useState } from "react";

const ORDER_STATUSES = [
  "placed",
  "paid",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

const money = (value) =>
  "₹" + Number(value || 0).toLocaleString("en-IN");

export default function AdminPanel() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [stockDrafts, setStockDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const [orderRes, productRes] = await Promise.all([
        fetch("/api/admin/orders", { cache: "no-store" }),
        fetch("/api/admin/products", { cache: "no-store" }),
      ]);

      if (!orderRes.ok || !productRes.ok) {
        throw new Error("Could not load store data. Please sign in again.");
      }

      const [orderData, productData] = await Promise.all([
        orderRes.json(),
        productRes.json(),
      ]);

      setOrders(Array.isArray(orderData) ? orderData : []);
      setProducts(Array.isArray(productData) ? productData : []);
    } catch (err) {
      setError(err.message || "Could not load data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function updateOrder(order, status) {
    const id = order.id ?? order._id ?? order.orderNumber;

    if (!id) {
      setError("This order has no usable ID.");
      return;
    }

    setBusy(String(id));
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data.message || "Could not update order.");

      setMessage("Order status updated.");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy("");
    }
  }

  async function updateStock(product) {
    const id = product.id ?? product._id;
    const stock = Number(stockDrafts[id]);

    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock must be a whole number of zero or more.");
      return;
    }

    setBusy(String(id));
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, stock }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data.message || "Could not update stock.");

      setMessage("Stock updated.");
      setStockDrafts((old) => {
        const next = { ...old };
        delete next[id];
        return next;
      });
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy("");
    }
  }

  if (loading) return <p>Loading store data...</p>;

  return (
    <div>
      <style>{`
        .ap-message { margin: 12px 0; color: #276738; }
        .ap-error { margin: 12px 0; color: #b42318; }
        .ap-section { margin: 24px 0; }
        .ap-table-wrap { overflow-x: auto; background: #fff; border-radius: 12px; }
        .ap-table { width: 100%; border-collapse: collapse; min-width: 620px; }
        .ap-table th, .ap-table td { padding: 12px; border-bottom: 1px solid #eee; text-align: left; }
        .ap-table th { color: #75665e; font-size: 13px; }
        .ap-table select, .ap-table input { padding: 8px; border: 1px solid #ddd; border-radius: 7px; }
        .ap-table input { width: 75px; }
        .ap-save { padding: 8px 12px; border: 0; border-radius: 7px; background: #6e0f2c; color: white; cursor: pointer; }
        .ap-save:disabled { opacity: .5; cursor: not-allowed; }
        .ap-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
        .ap-stats > div { padding: 16px; background: white; border: 1px solid #eaded3; border-radius: 12px; }
        .ap-stats span { display: block; color: #80736b; font-size: 13px; }
        .ap-stats b { display: block; margin-top: 5px; color: #6e0f2c; font-size: 24px; }
      `}</style>

      <button className="ap-save" onClick={loadData}>Refresh data</button>

      {message && <p className="ap-message" role="status">{message}</p>}
      {error && <p className="ap-error" role="alert">{error}</p>}

      <section className="ap-section ap-stats">
        <div><span>Total orders</span><b>{orders.length}</b></div>
        <div><span>Active orders</span><b>{orders.filter(o => o.status !== "cancelled" && o.status !== "delivered").length}</b></div>
        <div><span>Total sarees</span><b>{products.length}</b></div>
        <div><span>Low stock</span><b>{products.filter(p => Number(p.stock) > 0 && Number(p.stock) <= 3).length}</b></div>
        <div><span>Sold out</span><b>{products.filter(p => Number(p.stock) <= 0).length}</b></div>
      </section>

      <section className="ap-section">
        <h2>Orders</h2>

        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <div className="ap-table-wrap">
            <table className="ap-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Update status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => {
                  const id = order.id ?? order._id ?? order.orderNumber;
                  const status = ORDER_STATUSES.includes(order.status)
                    ? order.status
                    : "placed";

                  return (
                    <tr key={String(id ?? index)}>
                       <td>{order.orderId || order.orderNumber || order.id || order._id || `Order ${index + 1}`}</td>
                      <td>
  {order.address?.name || order.customerName || order.name || order.email || "—"}
  <br />
  <small>{order.address?.phone || order.email || ""}</small>
</td>
                      <td>{money(order.total)}</td>
                      <td>{order.status || "placed"}</td>
                      <td>
                        <select
                          value={status}
                          disabled={busy === String(id)}
                          onChange={(e) => updateOrder(order, e.target.value)}
                        >
                          {ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="ap-section">
        <h2>Saree stock</h2>

        {products.length === 0 ? (
          <p>No sarees found.</p>
        ) : (
          <div className="ap-table-wrap">
            <table className="ap-table">
              <thead>
                <tr>
                  <th>Saree</th>
                  <th>Price</th>
                  <th>Current stock</th>
                  <th>New stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => {
                  const id = product.id ?? product._id ?? index;

                  return (
                    <tr key={String(id)}>
                      <td>{product.name || "Unnamed saree"}</td>
                      <td>{money(product.price)}</td>
                      <td>{product.stock ?? 0}</td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={stockDrafts[id] ?? String(product.stock ?? 0)}
                          onChange={(e) =>
                            setStockDrafts((old) => ({
                              ...old,
                              [id]: e.target.value,
                            }))
                          }
                        />
                      </td>
                      <td>
                        <button
                          className="ap-save"
                          disabled={busy === String(id)}
                          onClick={() => updateStock(product)}
                        >
                          Save stock
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
