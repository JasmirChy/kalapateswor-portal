import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function AnnouncementModal({ modals = [] }) {
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    const candidate = modals.find((m) => {
      if (!m.is_active) return false;
      if (!m.show_once_per_session) return true;
      return !sessionStorage.getItem(`kp_modal_seen_${m.id}`);
    });
    setActiveModal(candidate || null);
  }, [modals]);

  if (!activeModal) return null;

  const dismiss = () => {
    if (activeModal.show_once_per_session) {
      sessionStorage.setItem(`kp_modal_seen_${activeModal.id}`, "1");
    }
    setActiveModal(null);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(9, 25, 46, 0.65)",
        display: "grid",
        placeItems: "center",
        zIndex: 1000,
        padding: 16,
      }}
    >
      <div className="card" style={{ width: "min(540px, 100%)", padding: 24, position: "relative" }}>
        <button
          onClick={dismiss}
          aria-label="Close announcement"
          style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none", cursor: "pointer" }}
        >
          <X size={20} />
        </button>
        <span className="badge">{activeModal.badge_text || "Announcement"}</span>
        <h3 style={{ margin: "10px 0 8px", color: "var(--brand-navy)" }}>{activeModal.title}</h3>
        {activeModal.image_url && (
          <img
            src={activeModal.image_url}
            alt={activeModal.title}
            style={{ width: "100%", maxHeight: 260, objectFit: "cover", borderRadius: 8, marginBottom: 12 }}
          />
        )}
        <p style={{ color: "var(--text-muted)", margin: "0 0 18px" }}>{activeModal.body}</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button className="btn btn-outline" onClick={dismiss}>Close</button>
          {activeModal.cta_url && (
            <a className="btn btn-primary" href={activeModal.cta_url} onClick={dismiss}>
              {activeModal.cta_label || "Learn More"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
