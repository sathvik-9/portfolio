import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { profile } from "./data";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".section").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="bg-slate-900 text-white selection:bg-mint selection:text-slate-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="shell flex flex-wrap justify-between gap-4 border-t border-white/10 py-8 text-sm text-slate-500">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#home" className="hover:text-mint">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}
