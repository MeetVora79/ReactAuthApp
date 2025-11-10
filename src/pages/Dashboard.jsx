import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="container mt-3 pt-3">
      {/* Welcome Banner */}
      <div
        className="p-4 mb-3 rounded-3 text-white shadow"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #002B5B)",
        }}
      >
        <h2 className="fw-bold mb-2">Welcome back, {user?.name}! 👋</h2>
        <p className="mb-0">
          Manage your account, view your profile, and explore your dashboard.
        </p>
      </div>

      {/* Cards Section */}
      <div className="row">
        <div className="col">
          <div className="card shadow-sm border-10 h-100">
            <div className="card-body text-center">
              <div className="display-5 mb-3 text-primary">
                <i className="bi bi-person-circle"></i>
              </div>
              <h5 className="card-title fw-bold">My Profile</h5>
              <p className="text-muted">View and update your personal info.</p>
              <Link to="/profile" className="btn btn-outline-primary">
                Go to Profile
              </Link>
            </div>
          </div>
        </div>       
      </div>

      {/* Footer message */}
      <div className="text-center mt-5 text-muted small">
        <p>© {new Date().getFullYear()} ReactAuthApp All Rights Reserved.</p>
      </div>
    </div>
  );
}
