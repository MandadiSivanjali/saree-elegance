"use client";
import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { getNext, nextQuery } from "../../lib/nextUrl";

export default function RegisterForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setQuery(nextQuery());
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");

    if (password !== form.get("confirm")) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message);
        setLoading(false);
        return;
      }

      const result = await signIn("credentials", { email, password, redirect: false });
      window.location.replace(result?.error ? "/login" + nextQuery() : getNext());
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <span className="eyebrow">NEW CUSTOMER</span>
      <h2>Create your account</h2>
      <p className="form-intro">It takes less than a minute.</p>

      <div className="field">
        <label htmlFor="r-name">Full name</label>
        <input type="text" id="r-name" name="name" placeholder="Enter your full name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="r-email">Email address</label>
        <input type="email" id="r-email" name="email" placeholder="you@example.com" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="r-password">Password</label>
        <input type="password" id="r-password" name="password" placeholder="At least 8 characters" autoComplete="new-password" required />
      </div>
      <div className="field">
        <label htmlFor="r-confirm">Confirm password</label>
        <input type="password" id="r-confirm" name="confirm" placeholder="Type the password again" autoComplete="new-password" required />
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Creating..." : "Create account"} <span aria-hidden="true">→</span>
      </button>
      {error && <p className="error" role="alert">{error}</p>}
      <p className="form-note">Already have an account? <a href={"/login" + query}>Log in</a></p>
    </form>
  );
}