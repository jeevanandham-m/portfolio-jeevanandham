import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Discipline from "./components/Discipline";
import Contact from "./components/Contact";
import SiteFooter from "./components/SiteFooter";

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.setAttribute("data-theme", "dark");
      window.localStorage.setItem("theme", "dark");
      return;
    }

    root.removeAttribute("data-theme");
    window.localStorage.setItem("theme", "light");
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16 }
    );

    const revealNodes = document.querySelectorAll("[data-reveal]");
    revealNodes.forEach((node) => observer.observe(node));

    return () => {
      revealNodes.forEach((node) => observer.unobserve(node));
      observer.disconnect();
    };
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navbar onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Discipline />
        <Contact />
      </main>
      <SiteFooter year={year} />
    </>
  );
}
