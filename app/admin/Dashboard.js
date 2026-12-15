"use client";
import { useEffect, useState } from "react";
import AdminPanel from "./AdminPanel";
import Sarees from "./Sarees";

const MENU = ["Dashboard", "Orders & Stock", "Sarees", "Returns"];
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");

function Overview() {
  const [data, setData] = useState(null);

  useEffect(() => {
    Promise.all(
      ["/api/admin/orders", "/api/admin/products"].map((u) =>
        fetch(u).then((r) => (r.ok ? r.json() : Promise.reject()))
      )
    )
      .then(([orders, products]) => setData({ orders, products }))
      .catch(() => setData({ failed: true }));
  }, []);

  if (!data) return <p>Loading…</p>;
  if (data.failed) return <p>Could not load. Please refresh or sign in again.</p>;

  const live = data.orders.filter((o) => o.status !== "cancelled");
  const cards = [
    ["Total orders", data.orders.length],
    ["Order value", money(live.reduce((s, o) => s + (o.total || 0), 0))],
    ["To ship", live.filter((o) => ["placed", "paid", "packed"].includes(o.status || "placed")).length],
    ["Total sarees", data.products.length],
    ["Sold out", data.products.filter((p) => !p.stock).length],
    ["Low stock (1–3)", data.products.filter((p) => p.stock > 0 && p.stock <= 3).length],
  ];

  return (
    <div className="adm-cards">
      {cards.map(([label, value]) => (
        <div key={label}><span>{label}</span><b>{value}</b></div>
      ))}
    </div>
  );
}
function Returns() {
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #eaded3",
      borderRadius: "10px",
      padding: "28px",
      color: "#4b2433"
    }}>
      <h2 style={{ marginTop: 0 }}>Returns Management</h2>

      <p style={{ color: "#806d73" }}>
        Customer return requests will appear here.
      </p>

      <div style={{
        padding: "22px",
        background: "#faf6f3",
        borderRadius: "8px",
        textAlign: "center"
      }}>
        <h3>No return requests to display</h3>
        <p style={{ color: "#806d73", fontSize: "14px" }}>
          When customers request a return, you will be able to
          review and manage those requests here.
        </p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [view, setView] = useState("Dashboard");

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    window.location.replace("/admin");
  }

  return (
    <div className="adm">
      <style>{`
        .adm { display: flex; min-height: 100vh; background: #f7f3ef; }
        .adm-side { width: 220px; padding: 24px 14px; background: #2c0b19; color: #fff; }
        .adm-side h2 { color: #fff; font-size: 20px; margin: 0 8px 24px; }
        .adm-side button { display: block; width: 100%; padding: 11px 12px; margin-bottom: 4px; border: 0; border-radius: 8px; background: none; color: #f3dfe5; text-align: left; font-size: 14px; cursor: pointer; }
        .adm-side button.on, .adm-side button:hover { background: #6e0f2c; color: #fff; }
        .adm-main { flex: 1; min-width: 0; padding: 28px; }
        .adm-main h1 { font-size: 28px; margin: 0 0 22px; }
        .adm-cards, .admin-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px; margin-bottom: 22px; }
        .adm-cards > div, .admin-stats > div, .adm .order-card { padding: 18px; border: 1px solid #eaded3; border-radius: 12px; background: #fff; }
        .adm-cards span, .admin-stats span { display: block; color: #80736b; font-size: 13px; }
        .adm-cards b, .admin-stats b { font-size: 26px; color: #6e0f2c; }
        .admin-tabs { display: flex; gap: 8px; margin-bottom: 18px; }
        .admin-tabs button, .stock-save { padding: 8px 18px; border: 1px solid #6e0f2c; border-radius: 8px; background: #fff; color: #6e0f2c; cursor: pointer; }
        .admin-tabs button.on { background: #6e0f2c; color: #fff; }
        .adm .order-card { margin-bottom: 14px; }
        .adm .order-top, .adm .order-items li, .adm .order-total { display: flex; justify-content: space-between; gap: 12px; }
        .adm .order-top small { display: block; color: #80736b; }
        .adm .order-items { list-style: none; padding: 0; }
        .status-select, .stock-input { padding: 7px; border: 1px solid #ddd; border-radius: 6px; }
        .stock-input { width: 80px; }
        .stock-input.low { border-color: #b42318; }
        .admin-table-wrap { overflow-x: auto; background: #fff; border-radius: 12px; }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th, .admin-table td { padding: 12px; border-bottom: 1px solid #eee; text-align: left; }
        @media (max-width: 700px) {
          .adm { display: block; }
          .adm-side { width: auto; }
          .adm-main { padding: 18px; }
        }
      `}</style>

      <aside className="adm-side">
        <h2>Saree Elegance</h2>
        {MENU.map((m) => (
          <button key={m} className={view === m ? "on" : ""} onClick={() => setView(m)}>{m}</button>
        ))}
        <button onClick={logout}>Logout</button>
      </aside>

      <main className="adm-main">
        <h1>{view}</h1>
        {view === "Dashboard" && <Overview />}
        {view === "Orders & Stock" && <AdminPanel />}
        {view === "Sarees" && <Sarees />}
        {view === "Returns" && <Returns />}
      </main>
    </div>
  );
}