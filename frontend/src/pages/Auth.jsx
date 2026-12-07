import React, { useState } from "react";
import logoImg from "../../assets/OIG2.png";
import "./Auth.css";
import api, { errorMessage } from "../api.js";

export default function Auth({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!username.trim() || !password || (isSignUp && !email.trim())) {
      setError("Please complete every field.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const response = isSignUp
        ? await api.post("/auth/register", { username, email, password })
        : await api.post("/auth/login", { identifier: username, password });
      onLogin(response.data);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp((prev) => !prev);
    setError("");
    setPassword("");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* LEFT SIDE: Logo, Pill & Tagline */}
        <div className="auth-left">

        <div className="auth-brand-row">
          <div className="auth-logo-wrap">
            <img src={logoImg} alt="AI Study" className="auth-logo" />
          </div>
          <span className="auth-brand-name">AI Study</span>
        </div>

          <span className="auth-pill">AI Study</span>

          <h2 className="auth-tagline">
            Smarter Today.
            <span>Better Tomorrow.</span>
          </h2>
          <p className="auth-tagline-sub">
            Your AI-powered study partner for every goal.
          </p>
        </div>

        {/* RIGHT SIDE: Welcome Back & Form */}
        <div className="auth-right">
          <div className="auth-header">
            <h1 className="auth-title">
              {isSignUp ? "Create an Account" : "Welcome Back"}
            </h1>
            <p className="auth-subtitle">
              {isSignUp
                ? "Start saving your study progress, flashcards, and personalized decks."
                : "Save your study progress, flashcards, and personalized learning experience."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="auth-field">
              <label htmlFor="username">{isSignUp ? "Username" : "Username or Email"}</label>
              <input
                id="username"
                type="text"
                placeholder={isSignUp ? "Choose a username" : "Enter your username or email"}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>

            {isSignUp && <div className="auth-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
              <small>Use a password with at least 12 characters.</small>
            </div>}
            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="password">Password</label>
                {!isSignUp && (
                  <button
                    type="button"
                    className="auth-link-muted"
                    onClick={() =>
                      setError("Password reset is not implemented yet.")
                    }
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isSignUp ? "new-password" : "current-password"}
              />
            </div>

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={busy} className="auth-primary-btn">
              {busy ? "Please wait…" : isSignUp ? "Create Account →" : "Sign In →"}
            </button>
          </form>

          <p className="auth-switch">
            {isSignUp ? "Already have an account?" : "New here?"}{" "}
            <button type="button" disabled={busy} onClick={toggleMode}>
              {isSignUp ? "Sign In" : "Create an Account"}
            </button>
          </p>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <button
            type="button"
            className="auth-guest-btn"
            disabled={busy}
            onClick={() => onLogin({ username: "Guest", guest: true })}
          >
            Continue as Guest
          </button>

          <div className="auth-footer-tags">
            <span>Secure &amp; Private</span>
            <span>•</span>
            <span>Sync Across Devices</span>
            <span>•</span>
            <span>Built for Learning</span>
          </div>
        </div>
      </div>
    </div>
  );
}
