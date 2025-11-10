import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Please enter email and password.");
      return;
    }
    const res = login(form.email, form.password);
    if (!res.success) setError(res.message);
    else navigate("/dashboard");
  };

  return (
    <div className="card mx-auto p-4" style={{ maxWidth: "450px" }}>
      <h3 className="mb-3 text-center">Login</h3>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={onSubmit}>
        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            className="form-control"
            type="email"
            placeholder="Enter your email"
          />
        </div>

        {/* Password + Show/Hide */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <div className="input-group">
            <input
              name="password"
              value={form.password}
              onChange={onChange}
              className="form-control"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button className="btn btn-primary w-100 mt-2">Login</button>
      </form>

      {/* Footer text */}
      <div className="text-center mt-3">
        <small>
          Don’t have an account?{" "}
          <Link to="/register" className="text-decoration-none">
            Register
          </Link>
        </small>
      </div>
    </div>
  );
}
