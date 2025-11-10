import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("Please fill all fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const res = register({
      name: form.name,
      email: form.email,
      password: form.password,
    });

    if (!res.success) setError(res.message);
    else navigate("/login");
  };

  return (
    <div className="card mx-auto mb-5 p-4" style={{ maxWidth: "450px" }}>
      <h3 className="mb-3 text-center">Register</h3>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={onSubmit}>
        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            className="form-control"
            placeholder="Enter your name"
          />
        </div>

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

        {/* Password + show/hide */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <div className="input-group">
            <input
              name="password"
              value={form.password}
              onChange={onChange}
              className="form-control"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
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

        {/* Confirm Password */}
        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <input
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={onChange}
            className="form-control"
            type="password"
            placeholder="Re-enter your password"
          />
        </div>

        <button className="btn btn-primary w-100 mt-2">Register</button>
      </form>

      {/* Footer link */}
      <div className="text-center mt-3">
        <small>
          Already have an account?{" "}
          <Link to="/login" className="text-decoration-none">
            Login
          </Link>
        </small>
      </div>
    </div>
  );
}
