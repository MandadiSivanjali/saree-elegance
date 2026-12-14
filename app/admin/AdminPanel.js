"use client";
import { useEffect, useState } from "react";

const STATUSES = ["placed", "paid", "packed", "shipped", "delivered", "cancelled"];

const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

const when = (d) =>
  new Date(d).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export default function AdminPanel() {
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const [o, p] = await Promise.all([
        fetch("/api/admin/orders"),
        fetch("/api/admin/products"),
      ]);
      if (!o.ok || !p.ok) throw new Error("load failed");
      setOrders(await o.json());
      setProducts(await p.json());
    } catch (err) {
      setNotice("Could not load data. Please refresh the page.");
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function changeStatus(orderId, status) {
    if (
      status === "cancelled" &&
      !window.confirm("Cancel this order? The stock will be put back.")
    ) {
      return;
    }
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, status }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice(data.message || "Could not update the order.");
      return;
    }
    setNotice(`Order ${orderId} is now "${status}".`);
    load();
  }

  async function saveStock(id) {
    const text = String(drafts[id] ?? "").trim();
    const value = Number(text);
    if (text === "" || !Number.isInteger(value) || value < 0) {
      setNotice("Stock must be a whole number, 0 or more.");
      return;
    }
    const res = await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stock: value }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice(data.message || "Could not save stock.");
      return;
    }
    setProducts((list) =>
      list.map((p) => (p.id === id ? { ...p, stock: value } : p))
    );
    setDrafts((d) => {
      const next = { ...d };
      delete next[id];
      return next;
    });
    setNotice("Stock saved.");
  }

  const live = orders.filter((o) => o.status !== "cancelled");
  const revenue = live.reduce((sum, o) => sum + (o.total || 0), 0);
  const toShip = orders.filter((o) =>
    ["placed", "paid", "packed"].includes(o.status || "placed")
  ).length;

  if (loading) return <p className="admin-note">Loading…</p>;

  return (
    <div className="admin">
      <div className="admin-stats">
        <div><span>Orders</span><b>{orders.length}</b></div>
        <div><span>To ship</span><b>{toShip}</b></div>
        <div><span>Sales (not cancelled)</span><b>{money(revenue)}</b></div>
      </div>

      <div className="admin-tabs">
        <button
          className={tab === "orders" ? "on" : ""}
          onClick={() => setTab("orders")}
        >
          Orders
        </button>
        <button
          className={tab === "stock" ? "on" : ""}
          onClick={() => setTab("stock")}
        >
          Stock
        </button>
      </div>

      {notice && <p className="admin-note" role="status">{notice}</p>}

      {tab === "orders" &&
        (orders.length === 0 ? (
          <p className="admin-note">No orders yet.</p>
        ) : (
          orders.map((order) => {
            const status = order.status || "placed";
            return (
              <article className="order-card" key={order.orderId}>
                <div className="order-top">
                  <div>
                    <b>Order {order.orderId}</b>
                    <small>
                      {when(order.date)}
                      {order.email ? " · " + order.email : " · guest (old order)"}
                    </small>
                  </div>
                  <select
                    className="status-select"
                    value={status}
                    disabled={status === "cancelled"}
                    onChange={(e) => changeStatus(order.orderId, e.target.value)}
                    aria-label={"Status of order " + order.orderId}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <ul className="order-items">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      <span>{item.name} × {item.qty}</span>
                      <span>{money(item.price * item.qty)}</span>
                    </li>
                  ))}
                </ul>

                <div className="order-total">
                  <span>Total</span>
                  <b>{money(order.total)}</b>
                </div>

                {order.address && (
                  <p className="order-address">
                    {order.address.name} · {order.address.phone}<br />
                    {order.address.line1}, {order.address.city},{" "}
                    {order.address.state} - {order.address.pincode}
                  </p>
                )}
              </article>
            );
          })
        ))}

      {tab === "stock" && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Saree</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const draft = drafts[p.id];
                const changed = draft !== undefined && String(draft) !== String(p.stock);
                return (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.cat}</td>
                    <td>{money(p.price)}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        inputMode="numeric"
                        className={"stock-input" + (Number(p.stock) <= 3 ? " low" : "")}
                        value={draft ?? p.stock ?? 0}
                        onChange={(e) =>
                          setDrafts((d) => ({ ...d, [p.id]: e.target.value }))
                        }
                        aria-label={"Stock for " + p.name}
                      />
                    </td>
                    <td>
                      <button
                        className="btn btn-primary stock-save"
                        disabled={!changed}
                        onClick={() => saveStock(p.id)}
                      >
                        Save
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}