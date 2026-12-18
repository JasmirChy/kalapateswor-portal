// FacultyManager.jsx
import { useEffect, useState } from "react";
import api, { unwrapList } from "../../api/client";

export default function FacultyManager() {
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({ full_name: "", group: "TEACHER", designation: "", qualification: "", display_order: 10 });
  const [photo, setPhoto] = useState(null);

  const load = () => api.get("/faculty/").then((r) => setMembers(unwrapList(r.data)));
  useEffect(() => { load(); }, []);

  const addMember = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (photo) fd.append("photo_file", photo);
    await api.post("/faculty/", fd);
    setForm({ full_name: "", group: "TEACHER", designation: "", qualification: "", display_order: 10 });
    setPhoto(null);
    load();
  };

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <h1 style={{ margin: 0, color: "var(--brand-navy)" }}>Faculty Manager</h1>
      <form className="card" style={{ padding: 20, display: "grid", gap: 12, maxWidth: 640 }} onSubmit={addMember}>
        <input className="input" placeholder="Full Name *" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
        <select className="select" value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value })}>
          <option value="LEADERSHIP">Leadership</option>
          <option value="TEACHER">Teaching Faculty</option>
          <option value="SMC">SMC</option>
          <option value="STAFF">Support Staff</option>
        </select>
        <input className="input" placeholder="Designation *" required value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
        <input className="input" placeholder="Qualification" value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} />
        <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
        <button className="btn btn-primary" type="submit">Add Faculty Member</button>
      </form>
      <div style={{ display: "grid", gap: 10 }}>
        {members.map((m) => (
          <div key={m.id} className="card" style={{ padding: 14, display: "flex", justifyContent: "space-between" }}>
            <span><strong>{m.full_name}</strong> — {m.designation}</span>
            <button className="btn btn-outline" onClick={async () => { await api.delete(`/faculty/${m.id}/`); load(); }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
