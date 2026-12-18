// AboutPage.jsx
import { useOutletContext } from "react-router-dom";

export default function AboutPage() {
  const { school } = useOutletContext() || {};
  return (
    <div className="container" style={{ padding: "40px 0", display: "grid", gap: 20 }}>
      <h1 style={{ margin: 0, color: "var(--brand-navy)" }}>About {school?.name_en || "Our School"}</h1>
      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ marginTop: 0 }}>History & Legacy</h3>
        <p style={{ color: "var(--text-muted)" }}>{school?.about_history || "Serving lower secondary students with dedication."}</p>
      </div>
      <div className="grid-3">
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginTop: 0 }}>Mission</h3>
          <p style={{ color: "var(--text-muted)" }}>{school?.mission || "Strong foundational academics and character."}</p>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginTop: 0 }}>Vision</h3>
          <p style={{ color: "var(--text-muted)" }}>{school?.vision || "Empowering learners to thrive in higher studies."}</p>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginTop: 0 }}>Principal's Message</h3>
          <p style={{ color: "var(--text-muted)" }}>{school?.principal_message || "Welcome to our school community."}</p>
        </div>
      </div>
    </div>
  );
}
