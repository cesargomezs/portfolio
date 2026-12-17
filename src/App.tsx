import { useEffect, useState } from "react";
import Navbar from "./components/navigation/navbar";
import Home from "./components/sections/home";
import About from "./components/sections/about";
import PortafolioSection from "./components/sections/portafolioSection";
import { Experience } from "./components/sections/experience";
import Contact from "./components/sections/contact";
import { RevealSection } from "./components/RevealSection";
import { CircleMenuDock } from "./components/CircleMenuDock";
import { useAppSelector } from "./components/redux/hooks";
import "./styles/main.css";
import "./styles/App.css";
import "./styles/editorialPortfolio.css";

function App() {
  const locale = useAppSelector((state) => state.localizer.locale);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          : 0;
      setScrollProgress(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="aqua-app-shell">
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Navbar locale={locale} />

      <main className="portfolio-main">
        <Home locale={locale} />

        <RevealSection>
          <About locale={locale} />
        </RevealSection>

        <RevealSection>
          <PortafolioSection locale={locale} />
        </RevealSection>

        <RevealSection>
          <Experience locale={locale} />
        </RevealSection>

        <RevealSection>
          <Contact locale={locale} />
        </RevealSection>
      </main>

      <CircleMenuDock
        locale={locale}
        isOpen={menuOpen}
        onToggle={() => setMenuOpen((prev) => !prev)}
        onClose={() => setMenuOpen(false)}
      />
    </div>
  );
}

export default App;
