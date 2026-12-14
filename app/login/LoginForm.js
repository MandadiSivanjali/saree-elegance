"use client";
import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { getNext, nextQuery } from "../../lib/nextUrl";

export default function LoginForm() {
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
    setLoading(true);
    try {
      const result = await signIn("credentials", {
        email: String(form.get("email") || ""),
        password: String(form.get("password") || ""),
        redirect: false,
      });
      if (result?.error) {
        setError("Wrong email or password.");
        setLoading(false);
        return;
      }
      window.location.replace(getNext());
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <span className="eyebrow">LOG IN</span>
      <h2>Sign in to your account</h2>
      <p className="form-intro">Enter the email and password you registered with.</p>

      <div className="field">
        <label htmlFor="l-email">Email address</label>
        <input type="email" id="l-email" name="email" placeholder="you@example.com" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="l-password">Password</label>
        <input type="password" id="l-password" name="password" placeholder="Your password" autoComplete="current-password" required />
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Signing in..." : "Log in"} <span aria-hidden="true">→</span>
      </button>
      {error && <p className="error" role="alert">{error}</p>}
      <p className="form-note">New here? <a href={"/register" + query}>Create an account</a></p>
    </form>
  );
}