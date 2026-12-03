import { useEffect, useState } from "react";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Systems from "./components/Systems";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Process from "./components/Process";
import Terminal from "./components/Terminal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import ProjectPage from "./components/ProjectPage";
import NotFound from "./components/NotFound";
import Loader from "./components/Loader";
import Grain from "./components/Grain";
import Engine from "./components/Engine";
import { useDocumentMeta, useSmoothScroll } from "./hooks/hooks";
import "lenis/dist/lenis.css";

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const t = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72 });
        else el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }, 60);
      return () => window.clearTimeout(t);
    }
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Layout() {
  useSmoothScroll();
  const [showLoader] = useState(() => document.documentElement.hasAttribute("data-loading"));
  return (
    <>
      {showLoader && <Loader />}
      <Grain />
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
      <Cursor />
      <ScrollToHash />
    </>
  );
}

function Home() {
  useDocumentMeta(
    "Seranjivi K (Siran Jeevi) · Senior Low-Code & Full-Stack Developer",
    "Portfolio of Seranjivi K (Siran Jeevi), a Senior Low-Code and Full-Stack Developer in Chennai with 5+ years building enterprise applications, workflow automation, mobile apps and integrations.",
  );
  return (
    <>
      <Hero />
      <Work />
      <Engine />
      <Systems />
      <Skills />
      <Journey />
      <Process />
      <Terminal />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
