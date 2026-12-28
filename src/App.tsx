import { useLocation, Routes, Route } from "react-router-dom";

import { useEffect } from "react";
import { pages, origin, brand } from "./data/seo";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Clinics from "./pages/Clinics";
import Doctors from "./pages/Doctors";
import Specialties from "./pages/Specialties";
import Agreements from "./pages/Agreements";
import NotFound from "./pages/NotFound";
import DoctorProfile from "./pages/DoctorProfile";
import NewsPage from "./pages/NewsPage";
import "./index.css";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const clean = pathname.replace(/\/+$/, "") || "/";
    const page = pages.find(([path]) => path === (clean === "/clinicas" ? "/clinicas/" : clean));
    document.title = page?.[1] ?? "Página não encontrada | " + brand;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page?.[2] ?? "A página solicitada não foi encontrada.");
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (page) {
      robots?.remove();
      const link = canonical ?? document.createElement("link");
      link.rel = "canonical";
      link.href = origin + page[0];
      if (!canonical) document.head.append(link);
    } else {
      canonical?.remove();
      const meta = robots ?? document.createElement("meta");
      meta.name = "robots";
      meta.content = "noindex";
      if (!robots) document.head.append(meta);
    }
  }, [pathname]);

  return (
      <div className="min-h-dvh bg-gradient-to-b from-emerald-50 via-white to-white text-slate-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clinicas/" element={<Clinics />} />
            <Route path="/medicos" element={<Doctors />} />
            <Route path="/medicos/:id" element={<DoctorProfile />} />
            <Route path="/especialidades" element={<Specialties />} />
            <Route path="/acordos" element={<Agreements />} />
            <Route path="/noticias" element={<NewsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
  );
}
