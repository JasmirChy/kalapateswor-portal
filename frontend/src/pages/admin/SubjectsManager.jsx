// SubjectsManager.jsx
import { useEffect, useState } from "react";
import api, { unwrapList } from "../../api/client";

export default function SubjectsManager() {
  const [grades, setGrades] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [gradeForm, setGradeForm] = useState({ name: "", level_category: "Lower Secondary (6-8)", display_order: 1 });
  const [subForm, setSubForm] = useState({ grade_level: "", name: "", code: "", credit_hours: "4.0", description: "" });

  const load = async () => {
    const [g, s] = await Promise.all([api.get("/academics/grades/"), api.get("/academics/subjects/")]);
    const gl = unwrapList(g.data);
    setGrades(gl);
    setSubjects(unwrapList(s.data));
    if (gl[0] && !subForm.grade_level) setSubForm((prev) => ({ ...prev, grade_level: String(gl[0].id) }));
  };
  useEffect(() => { load(); }, []);

  const createGrade = async (e) => {
    e.preventDefault();
    await api.post("/academics/grades/", gradeForm);
    setGradeForm({ name: "", level_category: "Lower Secondary (6-8)", display_order: 1 });
    load();
  };

  const createSubject = async (e) => {
    e.preventDefault();
    await api.post("/academics/subjects/", subForm);
    setSubForm((prev) => ({ ...prev, name: "", code: "", description: "" }));
    load();
  };

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <h1 style={{ margin: 0, color: "var(--brand-navy)" }}>Subjects & Grade Levels</h1>
      <div className="grid-3">
        <form className="card" style={{ padding: 18, display: "grid", gap: 10 }} onSubmit={createGrade}>
          <h3 style={{ margin: 0 }}>Add Grade Level</h3>
          <input className="input" placeholder="e.g., Grade 6" required value={gradeForm.name} onChange={(e) => setGradeForm({ ...gradeForm, name: e.target.value })} />
          <button className="btn btn-primary" type="submit">Save Grade</button>
        </form>
        <form className="card" style={{ padding: 18, display: "grid", gap: 10 }} onSubmit={createSubject}>
          <h3 style={{ margin: 0 }}>Add Subject</h3>
          <select className="select" value={subForm.grade_level} onChange={(e) => setSubForm({ ...subForm, grade_level: e.target.value })}>
            {grades.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
          <input className="input" placeholder="Subject Name *" required value={subForm.name} onChange={(e) => setSubForm({ ...subForm, name: e.target.value })} />
          <input className="input" placeholder="Code (e.g., ENG-6)" value={subForm.code} onChange={(e) => setSubForm({ ...subForm, code: e.target.value })} />
          <button className="btn btn-primary" type="submit">Save Subject</button>
        </form>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {subjects.map((s) => (
          <div key={s.id} className="card" style={{ padding: 14, display: "flex", justifyContent: "space-between" }}>
            <span><strong>{s.grade_level_name}</strong> — {s.name} ({s.code || "No code"})</span>
            <button className="btn btn-outline" onClick={async () => { await api.delete(`/academics/subjects/${s.id}/`); load(); }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
