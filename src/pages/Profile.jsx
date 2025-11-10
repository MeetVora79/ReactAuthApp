import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, email: user.email });
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);
    const res = updateUser(form);
    if (!res.success) setErr(res.message);
    else setMsg("Profile updated successfully!");
  };

  return (
    <div
      className="card mx-auto p-4 shadow-lg border-0"
      style={{ maxWidth: "450px", marginTop: "40px", marginBottom: "40px" }}
    >
      <div className="d-flex ">
        <button className="btn btn-secondary " onClick={() => navigate(-1)}>
        ← Back
      </button>
      </div>
      

      <div className="text-center mb-4">
        <div
          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
          style={{ width: "80px", height: "80px", fontSize: "32px" }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h4 className="fw-bold">{user.name}</h4>
        <p className="text-muted mb-0">{user.email}</p>
        <hr />
      </div>

      {msg && <div className="alert alert-success text-center">{msg}</div>}
      {err && <div className="alert alert-danger text-center">{err}</div>}

      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label fw-semibold">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            className="form-control"
            placeholder="Enter your full name"
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            className="form-control"
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <button
          className="btn btn-primary w-100 mt-2"
          style={{
            transition: "all 0.3s ease",
          }}
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
