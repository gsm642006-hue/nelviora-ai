
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sprout,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Languages,
  ShieldCheck,
} from "lucide-react";

import "../../App.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    language: "English",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Temporary frontend demonstration.
    // Real account registration will be connected to the backend later.
    setSuccess("Your details look valid! Account creation will be available once the backend is connected.");
  };

  return (
    <div className="auth-page register-page">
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
            GROW WITH INTELLIGENCE
          </span>

          <h1>
            Your farm's
            <br />
            <em>future starts here.</em>
          </h1>

          <p>
            Create your account and bring your soil,
            crops, weather insights and farming history
            together in one intelligent space.
          </p>

          <div className="auth-benefit">
            <ShieldCheck size={20} />
            <span>A smarter journey for every growing season.</span>
          </div>
        </div>

        <p className="auth-panel-footer">
          Every Season Learns. Every Farm Improves.
        </p>
      </div>

      <div className="auth-form-panel register-form-panel">
        <div className="auth-form-container register-form-container">
          <Link to="/" className="auth-mobile-brand">
            <Sprout size={27} />
            NELVIORA AI
          </Link>

          <span className="auth-form-label">JOIN NELVIORA AI</span>

          <h2>Create your account</h2>

          <p className="auth-subtitle">
            Let's begin your journey towards smarter farming.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="fullName">Full name</label>

              <div className="auth-input-wrapper">
                <User size={19} />

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>
            </div>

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
              <label htmlFor="phone">Mobile number</label>

              <div className="auth-input-wrapper">
                <Phone size={19} />

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your 10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="language">Preferred language</label>

              <div className="auth-input-wrapper">
                <Languages size={19} />

                <select
                  id="language"
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                >
                  <option value="English">English</option>
                  <option value="Telugu">తెలుగు (Telugu)</option>
                  <option value="Hindi">हिन्दी (Hindi)</option>
                  <option value="Urdu">اردو (Urdu)</option>
                </select>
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
                  placeholder="Create a password (minimum 8 characters)"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="confirmPassword">Confirm password</label>

              <div className="auth-input-wrapper">
                <Lock size={19} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {error && <p className="auth-error">{error}</p>}

            {success && (
              <p className="auth-success">{success}</p>
            )}

            <button type="submit" className="auth-submit">
              Create account
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>

          <Link to="/" className="auth-back-link">
            ← Back to NELVIORA AI
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
