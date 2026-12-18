import { Link } from "react-router-dom";

export default function NoticeTicker({ notices = [] }) {
  if (!notices.length) return null;
  return (
    <div style={{ background: "var(--brand-navy-dark)", color: "#fff", fontSize: "0.88rem" }}>
      <div className="container" style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", overflowX: "auto" }}>
        <span className="badge" style={{ flexShrink: 0 }}>Notices</span>
        <div style={{ display: "flex", gap: 24, whiteSpace: "nowrap" }}>
          {notices.slice(0, 5).map((n) => (
            <Link key={n.id} to="/notices" style={{ color: "#f8fafc" }}>
              {n.published_date_bs ? `[${n.published_date_bs}] ` : ""}{n.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
