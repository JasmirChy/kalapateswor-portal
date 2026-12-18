import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import api, { unwrapList } from "../api/client";

export default function HomePage() {
  const { school, notices = [] } = useOutletContext() || {};
  const [slides, setSlides] = useState([]);
  const [facultyCount, setFacultyCount] = useState(0);
  const [subjectCount, setSubjectCount] = useState(0);

  useEffect(() => {
    api.get("/school/hero-slides/").then((r) => setSlides(unwrapList(r.data))).catch(() => {});
    api.get("/faculty/").then((r) => setFacultyCount(unwrapList(r.data).length)).catch(() => {});
    api.get("/academics/subjects/").then((r) => setSubjectCount(unwrapList(r.data).length)).catch(() => {});
  }, []);

  const hero = slides[0];

  return (
    <div>
      <section style={{ background: "linear-gradient(135deg, #0f294a 0%, #1e3a5f 100%)", color: "#fff", padding: "64px 0" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32, alignItems: "center" }}>
          <div>
            <span className="badge">Est. {school?.established_year_bs || "Lower Secondary Level"}</span>
            <h1 style={{ fontSize: "clamp(1.9rem, 3.8vw, 2.9rem)", margin: "14px 0 12px", lineHeight: 1.15 }}>
              {hero?.title || school?.name_en || "Shree Kalapateswor Lower Secondary School"}
            </h1>
            <p style={{ color: "#dbeafe", margin: "0 0 24px", maxWidth: 560 }}>
              {hero?.subtitle || school?.tagline || "Dedicated to academic excellence, discipline, and community heritage."}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to={hero?.cta_link || "/subjects"} className="btn btn-primary" style={{ background: "#fff", color: "var(--brand-navy)" }}>
                {hero?.cta_label || "Explore Subjects"}
              </Link>
              <Link to="/contact" className="btn btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
                Admission Inquiry
              </Link>
            </div>
          </div>
          {hero?.image_url && (
            <img src={hero.image_url} alt={hero.title} style={{ width: "100%", height: 320, objectFit: "cover", borderRadius: 14 }} />
          )}
        </div>
      </section>

      <section className="container" style={{ marginTop: -28, position: "relative", zIndex: 2 }}>
        <div className="grid-3">
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--brand-navy)" }}>{notices.length}</div>
            <div style={{ color: "var(--text-muted)" }}>Active Notices & Circulars</div>
          </div>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--brand-navy)" }}>{subjectCount}</div>
            <div style={{ color: "var(--text-muted)" }}>Subjects Offered</div>
          </div>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--brand-navy)" }}>{facultyCount}</div>
            <div style={{ color: "var(--text-muted)" }}>Faculty & Committee Members</div>
          </div>
        </div>
      </section>

      <section className="container" style={{ marginTop: 48 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ margin: 0, color: "var(--brand-navy)" }}>Latest Notices</h2>
          <Link to="/notices" style={{ color: "var(--brand-gold)", fontWeight: 600 }}>View all →</Link>
        </div>
        <div className="grid-3">
          {notices.slice(0, 3).map((n) => (
            <article key={n.id} className="card" style={{ padding: 20 }}>
              <span className="badge">{n.category}</span>
              <h3 style={{ margin: "10px 0 6px", fontSize: "1.08rem" }}>{n.title}</h3>
              <p style={{ color: "var(--text-muted)", margin: 0, fontSize: "0.92rem" }}>{n.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
