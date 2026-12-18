import { useEffect, useState } from "react";
import api, { unwrapList } from "../api/client";

export default function FacultyPage() {
  const [members, setMembers] = useState([]);
  const [group, setGroup] = useState("ALL");

  useEffect(() => {
    api.get("/faculty/").then((r) => setMembers(unwrapList(r.data))).catch(() => {});
  }, []);

  const filtered = group === "ALL" ? members : members.filter((m) => m.group === group);

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h1 style={{ marginTop: 0, color: "var(--brand-navy)" }}>Faculty & School Management</h1>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {["ALL", "LEADERSHIP", "TEACHER", "SMC", "STAFF"].map((g) => (
          <button key={g} className={`btn ${group === g ? "btn-primary" : "btn-outline"}`} onClick={() => setGroup(g)}>
            {g}
          </button>
        ))}
      </div>
      <div className="grid-3">
        {filtered.map((m) => (
          <div key={m.id} className="card" style={{ padding: 20 }}>
            {m.photo_url && (
              <img src={m.photo_url} alt={m.full_name} style={{ width: 84, height: 84, borderRadius: "50%", objectFit: "cover", marginBottom: 12 }} />
            )}
            <span className="badge">{m.group}</span>
            <h3 style={{ margin: "8px 0 4px" }}>{m.full_name}</h3>
            <div style={{ color: "var(--brand-navy)", fontWeight: 600, fontSize: "0.92rem" }}>{m.designation}</div>
            {m.qualification && <div style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>{m.qualification}</div>}
            {m.specialization && <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginTop: 8 }}>{m.specialization}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
