
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed. Please try again.");
        return;
      }

      router.refresh();
    } catch {
      setError("Could not connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-decoration decoration-one" />
      <div className="login-decoration decoration-two" />

      <section className="login-card">
        <div className="login-brand">
          <div className="brand-symbol">SE</div>
          <p className="brand-name">SAREE ELEGANCE</p>
          <span className="brand-line" />
          <p className="brand-caption">THE ART OF TRADITION</p>
        </div>

        <div className="login-heading">
          <span className="welcome-label">WELCOME BACK</span>
          <h1>Admin Login</h1>
          <p>Sign in to manage your store.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="admin-password">Password</label>

            <div className="password-wrapper">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "SIGNING IN..." : "SIGN IN"}
            {!loading && <span> →</span>}
          </button>
        </form>

        <div className="login-footer">
          <span />
          <p>PRIVATE ADMIN ACCESS</p>
          <span />
        </div>
      </section>

      <p className="copyright">
        © {new Date().getFullYear()} Saree Elegance. All rights reserved.
      </p>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 45px 20px 75px;
          background:
            radial-gradient(circle at 10% 15%, #ead6d5 0, transparent 32%),
            radial-gradient(circle at 90% 85%, #e7d2c4 0, transparent 30%),
            #f8f3ed;
          font-family: inherit;
        }

        .login-decoration {
          position: absolute;
          border: 1px solid rgba(104, 20, 48, 0.12);
          border-radius: 50%;
          pointer-events: none;
        }

        .decoration-one {
          width: 430px;
          height: 430px;
          top: -190px;
          left: -170px;
        }

        .decoration-two {
          width: 520px;
          height: 520px;
          right: -230px;
          bottom: -260px;
        }

        .login-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 440px;
          padding: 45px 42px 30px;
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid #eadbd5;
          border-radius: 5px;
          box-shadow: 0 20px 65px rgba(62, 24, 36, 0.11);
        }

        .login-brand {
          text-align: center;
          margin-bottom: 38px;
        }

        .brand-symbol {
          width: 58px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 13px;
          border: 1px solid #8b2947;
          border-radius: 50%;
          color: #7b1939;
          font-family: Georgia, serif;
          font-size: 21px;
          letter-spacing: 1px;
        }

        .brand-name {
          margin: 0;
          color: #68142f;
          font-family: Georgia, serif;
          font-size: 19px;
          letter-spacing: 3px;
          font-weight: 600;
        }

        .brand-line {
          display: block;
          width: 45px;
          height: 1px;
          background: #b68a64;
          margin: 13px auto 9px;
        }

        .brand-caption {
          margin: 0;
          color: #9a7b70;
          font-size: 9px;
          letter-spacing: 3px;
        }

        .login-heading {
          margin-bottom: 27px;
        }

        .welcome-label {
          color: #a77b65;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .login-heading h1 {
          margin: 9px 0 7px;
          color: #421425;
          font-family: Georgia, serif;
          font-size: 31px;
          font-weight: 500;
        }

        .login-heading p {
          margin: 0;
          color: #887b77;
          font-size: 13px;
        }

        .login-field {
          margin-bottom: 21px;
        }

        .login-field label {
          display: block;
          margin-bottom: 9px;
          color: #512337;
          font-size: 12px;
          font-weight: 600;
        }

        .login-field input {
          width: 100%;
          height: 49px;
          box-sizing: border-box;
          padding: 0 14px;
          border: 1px solid #e5d9d3;
          border-radius: 3px;
          outline: none;
          background: #fffdfb;
          color: #321522;
          font-size: 13px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .login-field input:focus {
          border-color: #8b2947;
          box-shadow: 0 0 0 3px rgba(139, 41, 71, 0.08);
        }

        .login-field input::placeholder {
          color: #b7aaa4;
        }

        .password-wrapper {
          position: relative;
        }

        .password-wrapper input {
          padding-right: 65px;
        }

        .password-toggle {
          position: absolute;
          top: 0;
          right: 10px;
          height: 49px;
          padding: 0 5px;
          border: 0;
          background: transparent;
          color: #8b2947;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          cursor: pointer;
        }

        .login-error {
          padding: 11px 12px;
          margin-bottom: 17px;
          border: 1px solid #f0caca;
          border-radius: 3px;
          background: #fff4f3;
          color: #a12b2b;
          font-size: 12px;
          line-height: 1.5;
        }

        .login-button {
          width: 100%;
          height: 51px;
          margin-top: 5px;
          border: 0;
          border-radius: 3px;
          background: #68142f;
          color: white;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }

        .login-button:hover:not(:disabled) {
          background: #852044;
          transform: translateY(-1px);
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          margin-top: 30px;
        }

        .login-footer span {
          width: 28px;
          height: 1px;
          background: #e3d4cd;
        }

        .login-footer p {
          margin: 0;
          color: #aa9990;
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        .copyright {
          position: absolute;
          bottom: 20px;
          left: 0;
          right: 0;
          margin: 0;
          color: #a08e86;
          font-size: 10px;
          text-align: center;
          letter-spacing: 0.5px;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 35px 24px 26px;
          }

          .login-heading h1 {
            font-size: 27px;
          }

          .decoration-one {
            width: 280px;
            height: 280px;
          }

          .decoration-two {
            width: 330px;
            height: 330px;
          }
        }
      `}</style>
    </main>
  );
}
