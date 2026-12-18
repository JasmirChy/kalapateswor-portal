// NoticesGalleryManager.jsx
import { useEffect, useState } from "react";
import api, { unwrapList } from "../../api/client";

export default function NoticesGalleryManager() {
  const [notices, setNotices] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [noticeForm, setNoticeForm] = useState({ title: "", category: "GENERAL", summary: "", published_date_bs: "" });
  const [albumTitle, setAlbumTitle] = useState("");
  const [photoForm, setPhotoForm] = useState({ album: "", caption: "" });
  const [photoFile, setPhotoFile] = useState(null);

  const load = async () => {
    const [n, a] = await Promise.all([api.get("/school/notices/"), api.get("/gallery/albums/")]);
    setNotices(unwrapList(n.data));
    const al = unwrapList(a.data);
    setAlbums(al);
    if (al[0] && !photoForm.album) setPhotoForm((p) => ({ ...p, album: String(al[0].id) }));
  };
  useEffect(() => { load(); }, []);

  const addNotice = async (e) => {
    e.preventDefault();
    await api.post("/school/notices/", noticeForm);
    setNoticeForm({ title: "", category: "GENERAL", summary: "", published_date_bs: "" });
    load();
  };

  const addAlbum = async (e) => {
    e.preventDefault();
    await api.post("/gallery/albums/", { title: albumTitle });
    setAlbumTitle("");
    load();
  };

  const addPhoto = async (e) => {
    e.preventDefault();
    if (!photoFile || !photoForm.album) return;
    const fd = new FormData();
    fd.append("album", photoForm.album);
    fd.append("caption", photoForm.caption);
    fd.append("image_file", photoFile);
    await api.post("/gallery/photos/", fd);
    setPhotoForm((p) => ({ ...p, caption: "" }));
    setPhotoFile(null);
    load();
  };

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <h1 style={{ margin: 0, color: "var(--brand-navy)" }}>Notices & Gallery Manager</h1>
      <div className="grid-3">
        <form className="card" style={{ padding: 18, display: "grid", gap: 10 }} onSubmit={addNotice}>
          <h3 style={{ margin: 0 }}>Post Notice</h3>
          <input className="input" placeholder="Notice Title *" required value={noticeForm.title} onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })} />
          <input className="input" placeholder="BS Date (e.g., 2083-09-03)" value={noticeForm.published_date_bs} onChange={(e) => setNoticeForm({ ...noticeForm, published_date_bs: e.target.value })} />
          <textarea className="textarea" rows={3} placeholder="Summary *" required value={noticeForm.summary} onChange={(e) => setNoticeForm({ ...noticeForm, summary: e.target.value })} />
          <button className="btn btn-primary" type="submit">Publish Notice</button>
        </form>
        <form className="card" style={{ padding: 18, display: "grid", gap: 10 }} onSubmit={addAlbum}>
          <h3 style={{ margin: 0 }}>New Gallery Album</h3>
          <input className="input" placeholder="Album Title *" required value={albumTitle} onChange={(e) => setAlbumTitle(e.target.value)} />
          <button className="btn btn-primary" type="submit">Create Album</button>
        </form>
        <form className="card" style={{ padding: 18, display: "grid", gap: 10 }} onSubmit={addPhoto}>
          <h3 style={{ margin: 0 }}>Upload Photo</h3>
          <select className="select" value={photoForm.album} onChange={(e) => setPhotoForm({ ...photoForm, album: e.target.value })}>
            {albums.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
          <input className="input" placeholder="Caption" value={photoForm.caption} onChange={(e) => setPhotoForm({ ...photoForm, caption: e.target.value })} />
          <input type="file" accept="image/*" required onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} />
          <button className="btn btn-primary" type="submit">Upload Photo</button>
        </form>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {notices.map((n) => (
          <div key={n.id} className="card" style={{ padding: 14, display: "flex", justifyContent: "space-between" }}>
            <span><strong>{n.title}</strong> ({n.category})</span>
            <button className="btn btn-outline" onClick={async () => { await api.delete(`/school/notices/${n.id}/`); load(); }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
