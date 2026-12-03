import React, { useState } from "react";
import logoImg from "../../assets/OIG2.png";
import "./Auth.css";

export default function Auth({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Please enter both a username/email and password.");
      return;
    }
    setError("");
    onLogin(username.trim());
  };

  const toggleMode = () => {
    setIsSignUp((prev) => !prev);
    setError("");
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
              <label htmlFor="username">Username or Email</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username or email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="password">Password</label>
                {!isSignUp && (
                  <button
                    type="button"
                    className="auth-link-muted"
                    onClick={() =>
                      setError("Password reset is disabled in guest/dev mode.")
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

            <button type="submit" className="auth-primary-btn">
              {isSignUp ? "Create Account →" : "Sign In →"}
            </button>
          </form>

          <p className="auth-switch">
            {isSignUp ? "Already have an account?" : "New here?"}{" "}
            <button type="button" onClick={toggleMode}>
              {isSignUp ? "Sign In" : "Create an Account"}
            </button>
          </p>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <button
            type="button"
            className="auth-guest-btn"
            onClick={() => onLogin("Guest")}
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