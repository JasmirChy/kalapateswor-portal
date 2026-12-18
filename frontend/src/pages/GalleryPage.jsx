// GalleryPage.jsx
import { useEffect, useState } from "react";
import api, { unwrapList } from "../api/client";

export default function GalleryPage() {
  const [albums, setAlbums] = useState([]);
  useEffect(() => {
    api.get("/gallery/albums/").then((r) => setAlbums(unwrapList(r.data))).catch(() => {});
  }, []);

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h1 style={{ marginTop: 0, color: "var(--brand-navy)" }}>Photo Gallery</h1>
      {albums.map((album) => (
        <section key={album.id} style={{ marginBottom: 36 }}>
          <h2 style={{ color: "var(--brand-navy)", marginBottom: 4 }}>{album.title}</h2>
          <p style={{ color: "var(--text-muted)", marginTop: 0 }}>{album.description}</p>
          <div className="grid-3">
            {(album.photos || []).map((photo) => (
              <div key={photo.id} className="card" style={{ overflow: "hidden" }}>
                <img src={photo.image_url} alt={photo.caption || album.title} style={{ width: "100%", height: 220, objectFit: "cover" }} />
                {photo.caption && <div style={{ padding: 12, fontSize: "0.9rem" }}>{photo.caption}</div>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
