// ContactPage.jsx
import { useState } from "react";
import api from "../api/client";

export default function ContactPage() {
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    inquiry_type: "ADMISSION",
    student_grade: "Grade 6",
    message: "",
  });
  const [status, setStatus] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setStatus("");
    try {
      await api.post("/inquiries/", form);
      setStatus("Submitted! Your message has been recorded and emailed to the school office.");
      setForm({ full_name: "", phone: "", email: "", inquiry_type: "ADMISSION", student_grade: "Grade 6", message: "" });
    } catch {
      setStatus("Could not submit inquiry. Please verify your details.");
    }
  };

  return (
    <div className="container" style={{ padding: "40px 0", maxWidth: 680 }}>
      <h1 style={{ marginTop: 0, color: "var(--brand-navy)" }}>Contact & Admission Inquiry</h1>
      <form className="card" style={{ padding: 24, display: "grid", gap: 14 }} onSubmit={submit}>
        <input className="input" placeholder="Full Name *" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
        <input className="input" placeholder="Phone Number *" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="input" type="email" placeholder="Email (optional)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <select className="select" value={form.inquiry_type} onChange={(e) => setForm({ ...form, inquiry_type: e.target.value })}>
            <option value="ADMISSION">Admission Inquiry</option>
            <option value="GENERAL">General Question</option>
            <option value="FEEDBACK">Parent / Alumni Feedback</option>
          </select>
          <input className="input" placeholder="Grade (e.g., Grade 6)" value={form.student_grade} onChange={(e) => setForm({ ...form, student_grade: e.target.value })} />
        </div>
        <textarea className="textarea" rows={4} placeholder="Your message *" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button className="btn btn-primary" type="submit">Send Inquiry</button>
        {status && <div style={{ color: "var(--brand-navy)", fontWeight: 600 }}>{status}</div>}
      </form>
    </div>
  );
}
