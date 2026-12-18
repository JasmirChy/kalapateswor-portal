// PublicLayout.jsx
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import api, { unwrapList } from "../api/client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NoticeTicker from "../components/NoticeTicker";
import AnnouncementModal from "../components/AnnouncementModal";

export default function PublicLayout() {
  const [school, setSchool] = useState(null);
  const [notices, setNotices] = useState([]);
  const [modals, setModals] = useState([]);

  useEffect(() => {
    Promise.allSettled([
      api.get("/school/profile/"),
      api.get("/school/notices/"),
      api.get("/school/modals/"),
    ]).then(([p, n, m]) => {
      if (p.status === "fulfilled") setSchool(p.value.data);
      if (n.status === "fulfilled") setNotices(unwrapList(n.value.data));
      if (m.status === "fulfilled") setModals(unwrapList(m.value.data));
    });
  }, []);

  return (
    <div>
      <NoticeTicker notices={notices} />
      <Navbar school={school} />
      <AnnouncementModal modals={modals} />
      <main>
        <Outlet context={{ school, notices }} />
      </main>
      <Footer school={school} />
    </div>
  );
}
