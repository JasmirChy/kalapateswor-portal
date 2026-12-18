// ModalsManager.jsx
import { useEffect, useState } from "react";
import api, { unwrapList } from "../../api/client";

export default function ModalsManager() {
  const [modals, setModals] = useState([]);
  const [form, setForm] = useState({ title: "", body: "", badge_text: "Notice", priority: 1, show_once_per_session: true, is_active: true });
  const [file, setFile] = useState(null);

  const load = () => api.get("/school/modals/").then((r) => setModals(unwrapList(r.data)));
  useEffect(() => { load(); }, []);

  const createModal = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append("image_file", file);
    await api.post("/school/modals/", fd);
    setForm({ title: "", body: "", badge_text: "Notice", priority: 1, show_once_per_session: true, is_active: true });
    setFile(null);
    load();
  };

  const remove = async (id) => {
    await api.delete(`/school/modals/${id}/`);
    load();
  };

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <h1 style={{ margin: 0, color: "var(--brand-navy)" }}>Modals & Popups Manager</h1>
      <form className="card" style={{ padding: 20, display: "grid", gap: 12, maxWidth: 640 }} onSubmit={createModal}>
        <input className="input" placeholder="Modal Title *" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea className="textarea" rows={3} placeholder="Popup message" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <input className="input" placeholder="Badge text" value={form.badge_text} onChange={(e) => setForm({ ...form, badge_text: e.target.value })} />
          <input className="input" type="number" placeholder="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} />
        </div>
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <button className="btn btn-primary" type="submit">Publish Modal</button>
      </form>
      <div style={{ display: "grid", gap: 10 }}>
        {modals.map((m) => (
          <div key={m.id} className="card" style={{ padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><strong>{m.title}</strong> — <span className="badge">{m.is_active ? "Active" : "Draft"}</span></div>
            <button className="btn btn-outline" onClick={() => remove(m.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
