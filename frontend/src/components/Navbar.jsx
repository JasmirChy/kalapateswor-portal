// Navbar.jsx
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/subjects", label: "Subjects" },
  { to: "/faculty", label: "Faculty" },
  { to: "/notices", label: "Notices" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar({ school }) {
  const [open, setOpen] = useState(false);

  return (
    <header style={{ background: "#fff", borderBottom: "1px solid var(--border-subtle)", position: "sticky", top: 0, zIndex: 50 }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", gap: 16 }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {school?.logo_url && (
            <img src={school.logo_url} alt="School logo" style={{ width: 44, height: 44, objectFit: "contain", borderRadius: 8 }} />
          )}
          <div>
            <div style={{ fontWeight: 700, color: "var(--brand-navy)", fontSize: "1.02rem" }}>
              {school?.name_en || "Shree Kalapateswor Lower Secondary School"}
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
              {school?.name_ne || "श्री कालापातेश्वर निम्न माध्यमिक विद्यालय"}
            </div>
          </div>
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                fontSize: "0.92rem",
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "var(--brand-navy)" : "var(--text-muted)",
              })}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/admin" className="btn btn-outline" style={{ padding: "7px 14px" }}>
            Admin
          </Link>
        </nav>

        <button onClick={() => setOpen((v) => !v)} style={{ display: "none" }} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
