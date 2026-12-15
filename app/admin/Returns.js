"use client";
import { useEffect, useState } from "react";

const STATUSES = ["requested", "approved", "rejected", "received", "refunded"];
const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

export default function Returns() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  async function load() {
    try {
      const res = await fetch("/api/admin/returns", { cache: "no-store" });
      if (!res.ok) throw new Error();
      setList(await res.json());
    } catch {
      setNotice("Could not load returns. Please refresh.");
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function change(returnId, status) {
    const res = await fetch("/api/admin/returns", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ returnId, status }),
    });
    const data = await res.json().catch(() => ({}));
    setNotice(res.ok ? "Return " + returnId + " is now " + status + "." : data.message || "Could not update.");
    if (res.ok) load();
  }

  if (loading) return <p>Loading…</p>;

  return (
    <div>
      {notice && <p role="status">{notice}</p>}
      {list.length === 0 && <p>No return requests.</p>}
      {list.map((r) => (
        <article className="order-card" key={r.returnId}>
          <div className="order-top">
            <div>
              <b>Order {r.orderId}</b>
              <small>{r.email} · {new Date(r.date).toLocaleDateString("en-IN")}</small>
            </div>
            <select
              className="status-select"
              value={r.status}
              onChange={(e) => change(r.returnId, e.target.value)}
              aria-label={"Status of return " + r.returnId}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <ul className="order-items">
            {(r.items || []).map((item) => (
              <li key={item.id}>
                <span>{item.name} × {item.qty}</span>
                <span>{money(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <p>Reason: {r.reason}</p>
        </article>
      ))}
    </div>
  );
}