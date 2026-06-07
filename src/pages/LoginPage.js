import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.email === "admin@campus.com" && form.password === "admin123") {
      const user = {
        name: "Admin",
        email: form.email,
        role: "admin",
      };
      onLogin(user);
      navigate("/admin");
      return;
    }

    if (form.email === "user@campus.com" && form.password === "user123") {
      const user = {
        name: "Student",
        email: form.email,
        role: "user",
      };
      onLogin(user);
      navigate("/dashboard");
      return;
    }

    setError("Invalid credentials");
  };

  return (
    <div className="login-layout">
      <div className="login-left">
        <div className="login-copy">
          <p className="brand-kicker">SMART CAMPUS HELPDESK</p>
          <h1>Complaint and resolution dashboard</h1>
          <p className="muted-text">
            Login to access complaint registration, tracking, analytics, and admin management.
          </p>

          <div className="login-info-grid">
            <div className="info-card">
              <h3>User Dashboard</h3>
              <p>Submit complaints, track status, search history, and monitor progress.</p>
            </div>
            <div className="info-card">
              <h3>Admin Dashboard</h3>
              <p>View metrics, manage complaints, filter records, and update statuses.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <p className="section-label">LOGIN</p>
          <h2>Welcome back</h2>
          <p className="muted-text">Enter your credentials to continue.</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            {error && <div className="error-box">{error}</div>}

            <button type="submit" className="primary-btn full-width">
              Login
            </button>
          </form>

          <div className="demo-credentials">
            <p><strong>Admin</strong>: admin@campus.com / admin123</p>
            <p><strong>User</strong>: user@campus.com / user123</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;