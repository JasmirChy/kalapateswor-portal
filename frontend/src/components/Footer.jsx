// Footer.jsx
import { Link } from "react-router-dom";

export default function Footer({ school }) {
  return (
    <footer style={{ background: "var(--brand-navy)", color: "#e2e8f0", marginTop: 64, padding: "40px 0 24px" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28 }}>
        <div>
          <h4 style={{ margin: "0 0 8px", color: "#fff" }}>{school?.name_en || "Shree Kalapateswor Lower Secondary School"}</h4>
          <p style={{ margin: 0, fontSize: "0.9rem", color: "#cbd5e1" }}>
            {school?.tagline || "Institutional academic portfolio serving lower secondary education."}
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px", color: "#fff" }}>Quick Links</h4>
          <div style={{ display: "grid", gap: 6, fontSize: "0.9rem" }}>
            <Link to="/about">About School</Link>
            <Link to="/subjects">Subjects & Syllabus</Link>
            <Link to="/faculty">Faculty & SMC</Link>
            <Link to="/notices">Notices</Link>
          </div>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px", color: "#fff" }}>Contact</h4>
          <p style={{ margin: "0 0 6px", fontSize: "0.9rem" }}>{school?.address || "Nepal"}</p>
          <p style={{ margin: "0 0 6px", fontSize: "0.9rem" }}>{school?.email || "info@kalapateswor.edu.np"}</p>
          {school?.phone && <p style={{ margin: 0, fontSize: "0.9rem" }}>{school.phone}</p>}
        </div>
      </div>
      <div className="container" style={{ borderTop: "1px solid rgba(255,255,255,0.15)", marginTop: 28, paddingTop: 16, fontSize: "0.84rem", color: "#94a3b8" }}>
        © {new Date().getFullYear()} {school?.name_en || "Shree Kalapateswor Lower Secondary School"}. All rights reserved.
      </div>
    </footer>
  );
}