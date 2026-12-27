
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sprout,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import "../../App.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please enter both email and password.");
      return;
    }

    // Temporary frontend demonstration.
    // Real authentication will be connected to the backend later.
    setError("Login backend is not connected yet.");
  };

  return (
    <div className="auth-page">

      <div className="auth-brand-panel">
        <Link to="/" className="auth-brand">
          <span className="brand-mark">
            <Sprout size={27} />
          </span>
          <span className="brand-name">
            NELVIORA<span>AI</span>
            <small>INTELLIGENCE FOR EVERY FARM</small>
          </span>
        </Link>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">
            <Sprout size={16} />
            INTELLIGENCE FOR EVERY FARM
          </span>

          <h1>
            Every season
            <br />
            <em>learns.</em>
          </h1>

          <p>
            Your farm's journey continues here.
            Access insights, understand your soil and
            make informed agricultural decisions.
          </p>

          <div className="auth-benefit">
            <ShieldCheck size={20} />
            <span>One connected space for smarter farming.</span>
          </div>
        </div>

        <p className="auth-panel-footer">
          Every Season Learns. Every Farm Improves.
        </p>
      </div>

      <div className="auth-form-panel">

        <div className="auth-form-container">

          <Link to="/" className="auth-mobile-brand">
            <Sprout size={27} />
            NELVIORA AI
          </Link>

          <span className="auth-form-label">
            WELCOME BACK
          </span>

          <h2>Sign in to your account</h2>

          <p className="auth-subtitle">
            Continue your journey towards smarter farming.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="auth-field">

              <label htmlFor="email">Email address</label>

              <div className="auth-input-wrapper">
                <Mail size={19} />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>

            </div>

            <div className="auth-field">

              <label htmlFor="password">Password</label>

              <div className="auth-input-wrapper">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            {error && (
              <p className="auth-error">{error}</p>
            )}

            <button type="submit" className="auth-submit">
              Sign in
              <ArrowRight size={18} />
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/register"> Create an account</Link>
          </p>

          <Link to="/" className="auth-back-link">
            ← Back to NELVIORA AI
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;
