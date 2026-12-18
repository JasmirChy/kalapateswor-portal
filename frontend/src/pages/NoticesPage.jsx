// NoticesPage.jsx
import { useEffect, useState } from "react";
import api, { unwrapList } from "../api/client";

export default function NoticesPage() {
  const [notices, setNotices] = useState([]);
  useEffect(() => {
    api.get("/school/notices/").then((r) => setNotices(unwrapList(r.data))).catch(() => {});
  }, []);

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h1 style={{ marginTop: 0, color: "var(--brand-navy)" }}>Notices & Circulars</h1>
      <div style={{ display: "grid", gap: 14 }}>
        {notices.map((n) => (
          <article key={n.id} className="card" style={{ padding: 20 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <span className="badge">{n.category}</span>
              {n.published_date_bs && <span style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>{n.published_date_bs}</span>}
            </div>
            <h3 style={{ margin: "8px 0 6px" }}>{n.title}</h3>
            <p style={{ margin: 0, color: "var(--text-muted)" }}>{n.summary}</p>
            {n.attachment_url && (
              <a href={n.attachment_url} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 10, color: "var(--brand-navy)", fontWeight: 600 }}>
                Download Attachment →
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
