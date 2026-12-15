"use client";
import { useState } from "react";

export default function ReturnButton({ orderId }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const res = await fetch("/api/returns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, reason }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) {
      window.location.reload();
    } else {
      setMessage(data.message || "Could not send your request.");
    }
  }

  if (!open) {
    return (
      <button className="btn btn-primary" type="button" onClick={() => setOpen(true)}>
        Request return
      </button>
    );
  }

  return (
    <form onSubmit={submit}>
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Why do you want to return this order?"
        required
        minLength={5}
        maxLength={500}
        rows={3}
        style={{ width: "100%", boxSizing: "border-box", padding: 10, marginBottom: 8 }}
      />
      <button className="btn btn-primary" type="submit" disabled={busy}>
        {busy ? "Sending…" : "Send request"}
      </button>{" "}
      <button className="btn" type="button" onClick={() => setOpen(false)}>Cancel</button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}