// ForgotPassword.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/client";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");

  const requestOtp = async (e) => {
    e.preventDefault();
    const { data } = await api.post("/auth/forgot-password/", { email });
    setMsg(data.detail);
    setStep(2);
  };

  const resetPassword = async (e) => {
    e.preventDefault();
    const { data } = await api.post("/auth/reset-password/", { email, otp, new_password: newPassword });
    setMsg(data.detail);
    setTimeout(() => navigate("/admin/login"), 1200);
  };

  return (
    <div className="container" style={{ padding: "64px 0", maxWidth: 440 }}>
      <div className="card" style={{ padding: 28, display: "grid", gap: 14 }}>
        <h2 style={{ margin: 0, color: "var(--brand-navy)" }}>Reset Admin Password (OTP)</h2>
        {step === 1 ? (
          <form onSubmit={requestOtp} style={{ display: "grid", gap: 12 }}>
            <input className="input" type="email" placeholder="Registered Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn btn-primary" type="submit">Send 6-Digit OTP</button>
          </form>
        ) : (
          <form onSubmit={resetPassword} style={{ display: "grid", gap: 12 }}>
            <input className="input" placeholder="6-Digit OTP" maxLength={6} required value={otp} onChange={(e) => setOtp(e.target.value)} />
            <input className="input" type="password" placeholder="New Password (min 8 chars)" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            <button className="btn btn-primary" type="submit">Verify & Reset Password</button>
          </form>
        )}
        {msg && <div style={{ color: "var(--brand-navy)", fontSize: "0.9rem" }}>{msg}</div>}
        <Link to="/admin/login" style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>← Back to Login</Link>
      </div>
    </div>
  );
}
