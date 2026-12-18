// AdminLayout.jsx
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/admin", label: "Overview", end: true },
  { to: "/admin/modals", label: "Modals & Popups" },
  { to: "/admin/faculty", label: "Faculty" },
  { to: "/admin/subjects", label: "Subjects" },
  { to: "/admin/content", label: "Notices & Gallery" },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "100vh" }}>
      <aside style={{ background: "var(--brand-navy)", color: "#fff", padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Kalapateswor Admin</div>
        <div style={{ fontSize: "0.82rem", color: "#cbd5e1", marginBottom: 12 }}>{user?.email}</div>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            style={({ isActive }) => ({
              padding: "9px 12px",
              borderRadius: 8,
              background: isActive ? "rgba(255,255,255,0.16)" : "transparent",
              color: "#fff",
              fontSize: "0.92rem",
            })}
          >
            {l.label}
          </NavLink>
        ))}
        <button className="btn btn-outline" style={{ marginTop: "auto", color: "#fff", borderColor: "rgba(255,255,255,0.3)" }} onClick={handleLogout}>
          Logout
        </button>
      </aside>
      <main style={{ padding: 28 }}>
        <Outlet />
      </main>
    </div>
  );
}
