// Dashboard.jsx (Overview + Change Password)
import { useState } from "react";
import api from "../../api/client";

export default function Dashboard() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [status, setStatus] = useState("");

  const changePass = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/change-password/", { old_password: oldPassword, new_password: newPassword });
      setStatus("Password updated.");
      setOldPassword("");
      setNewPassword("");
    } catch {
      setStatus("Failed to update password. Check your current password.");
    }
  };

  return (
    <div style={{ display: "grid", gap: 24, maxWidth: 620 }}>
      <h1 style={{ margin: 0, color: "var(--brand-navy)" }}>Admin Dashboard</h1>
      <form className="card" style={{ padding: 22, display: "grid", gap: 12 }} onSubmit={changePass}>
        <h3 style={{ margin: 0 }}>Change Password</h3>
        <input className="input" type="password" placeholder="Current Password" required value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
        <input className="input" type="password" placeholder="New Password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        <button className="btn btn-primary" type="submit">Update Password</button>
        {status && <div style={{ fontWeight: 600, color: "var(--brand-navy)" }}>{status}</div>}
      </form>
    </div>
  );
}
