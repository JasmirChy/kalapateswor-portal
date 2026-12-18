import { useEffect, useState } from "react";
import api, { unwrapList } from "../api/client";

export default function SubjectsPage() {
  const [grades, setGrades] = useState([]);
  const [selectedGrade, setSelectedGrade] = useState("ALL");

  useEffect(() => {
    api.get("/academics/grades/").then((r) => setGrades(unwrapList(r.data))).catch(() => {});
  }, []);

  const visibleGrades = selectedGrade === "ALL" ? grades : grades.filter((g) => String(g.id) === selectedGrade);

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h1 style={{ marginTop: 0, color: "var(--brand-navy)" }}>Subjects & Academic Levels</h1>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        <button className={`btn ${selectedGrade === "ALL" ? "btn-primary" : "btn-outline"}`} onClick={() => setSelectedGrade("ALL")}>
          All Levels
        </button>
        {grades.map((g) => (
          <button
            key={g.id}
            className={`btn ${selectedGrade === String(g.id) ? "btn-primary" : "btn-outline"}`}
            onClick={() => setSelectedGrade(String(g.id))}
          >
            {g.name}
          </button>
        ))}
      </div>

      {visibleGrades.map((grade) => (
        <section key={grade.id} style={{ marginBottom: 32 }}>
          <h2 style={{ color: "var(--brand-navy)", marginBottom: 6 }}>{grade.name}</h2>
          {grade.description && <p style={{ color: "var(--text-muted)", marginTop: 0 }}>{grade.description}</p>}
          <div className="grid-3">
            {(grade.subjects || []).map((s) => (
              <div key={s.id} className="card" style={{ padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <strong>{s.name}</strong>
                  <span className="badge">{s.code || `${s.credit_hours} Cr`}</span>
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: "8px 0" }}>{s.description}</p>
                <div style={{ fontSize: "0.84rem", color: "var(--brand-navy)" }}>
                  {s.teacher_name ? `Instructor: ${s.teacher_name}` : ""}
                </div>
                {s.syllabus_url && (
                  <a href={s.syllabus_url} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 10, color: "var(--brand-gold)", fontWeight: 600 }}>
                    Syllabus PDF →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
