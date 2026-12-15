"use client";
import { useEffect, useState } from "react";

const API = "/api/admin/products";
const TABS = ["All", "Published", "Draft", "Sold out"];
const match = {
  All: () => true,
  Published: (p) => p.status !== "draft" && p.stock > 0,
  Draft: (p) => p.status === "draft",
  "Sold out": (p) => p.status !== "draft" && !p.stock,
};

export default function Sarees() {
  const [list, setList] = useState([]);
  const [tab, setTab] = useState("All");
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  async function load() {
    const res = await fetch(API);
    if (res.ok) setList(await res.json());
    else setMessage("Could not load sarees. Please sign in again.");
  }
  useEffect(() => { load(); }, []);

  async function send(method, body) {
    const res = await fetch(API, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? "Saved." : data.message || "Could not save.");
    if (res.ok) await load();
    return res.ok;
  }

  async function save(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!data.old) delete data.old;
    const ok = editing.id
      ? await send("PATCH", { ...data, id: editing.id })
      : await send("POST", data);
    if (ok) setEditing(null);
  }

  const cats = [...new Set(list.map((p) => p.cat))];
  const field = (name, label, type = "text", required = false) => (
    <label>{label}
      <input name={name} type={type} min="0" required={required} defaultValue={editing[name] ?? ""} />
    </label>
  );

  return (
    <div>
      <style>{`
        .sr-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; padding: 18px; margin-bottom: 18px; background: #fff; border-radius: 12px; }
        .sr-form label { font-size: 13px; color: #80736b; }
        .sr-form input, .sr-form select { display: block; width: 100%; box-sizing: border-box; margin-top: 4px; padding: 9px; border: 1px solid #ddd; border-radius: 8px; }
        .sr-btn { margin: 0 6px 6px 0; padding: 7px 12px; border: 1px solid #6e0f2c; border-radius: 8px; background: #fff; color: #6e0f2c; cursor: pointer; }
      `}</style>

      {message && <p role="status">{message}</p>}
      <button className="sr-btn" onClick={() => setEditing({ status: "draft", stock: 1 })}>+ Add saree</button>

      {editing && (
        <form className="sr-form" key={editing.id || "new"} onSubmit={save}>
          {field("name", "Name", "text", true)}
          <label>Category
            <select name="cat" defaultValue={editing.cat || cats[0]}>
              {cats.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          {field("price", "Price (₹)", "number", true)}
          {field("old", "Original price (₹)", "number")}
          {field("stock", "Stock", "number", true)}
          {field("fabric", "Fabric")}
          {field("work", "Work")}
          {field("desc", "Description")}
          <label>Status
            <select name="status" defaultValue={editing.status || "published"}>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </label>
          <div>
            <button className="sr-btn" type="submit">Save</button>
            <button className="sr-btn" type="button" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="admin-tabs">
        {TABS.map((t) => (
          <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>
            {t} ({list.filter(match[t]).length})
          </button>
        ))}
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Saree</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>
            {list.filter(match[tab]).map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.cat}</td>
                <td>₹{p.price}</td>
                <td>{p.stock}</td>
                <td>
                  <button className="sr-btn" onClick={() => setEditing(p)}>Edit</button>
                  <button className="sr-btn" onClick={() => send("PATCH", { id: p.id, status: p.status === "draft" ? "published" : "draft" })}>
                    {p.status === "draft" ? "Publish" : "Move to draft"}
                  </button>
                  {p.stock > 0 && <button className="sr-btn" onClick={() => send("PATCH", { id: p.id, stock: 0 })}>Mark sold out</button>}
                  <button className="sr-btn" onClick={() => window.confirm("Remove " + p.name + "?") && send("DELETE", { id: p.id })}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}