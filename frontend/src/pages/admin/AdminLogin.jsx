// AdminLogin.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/admin");
    } catch {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="container" style={{ padding: "64px 0", maxWidth: 440 }}>
      <form className="card" style={{ padding: 28, display: "grid", gap: 14 }} onSubmit={handleSubmit}>
        <h2 style={{ margin: 0, color: "var(--brand-navy)" }}>School Admin Login</h2>
        <input className="input" type="email" placeholder="Admin Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <div style={{ color: "#b91c1c", fontSize: "0.9rem" }}>{error}</div>}
        <button className="btn btn-primary" type="submit">Sign In</button>
        <Link to="/admin/forgot-password" style={{ fontSize: "0.9rem", color: "var(--brand-gold)", textAlign: "center" }}>
          Forgot password? Reset with Email OTP
        </Link>
      </form>
    </div>
  );
}
