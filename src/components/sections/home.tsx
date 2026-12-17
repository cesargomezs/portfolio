import React, { useEffect, useRef, useState } from "react";
import { type LocalizerProps } from "../i18n/localizer";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { ArrowDownIcon } from "../Icons";

export const Home: React.FC<LocalizerProps> = ({ locale }) => {
  const isEn = String(locale).toLowerCase().startsWith("en");
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);
  const [isOverText, setIsOverText] = useState(false);
  const highlightsReveal = useScrollReveal<HTMLDivElement>(0.15);

  useEffect(() => {
    const handleWindowMove = (e: MouseEvent) => {
      const sec = sectionRef.current;
      const stg = stageRef.current;
      if (!sec || !stg) return;

      const secRect = sec.getBoundingClientRect();
      const insideSection =
        e.clientX >= secRect.left &&
        e.clientX <= secRect.right &&
        e.clientY >= secRect.top &&
        e.clientY <= secRect.bottom;

      if (!insideSection) {
        setMouse(null);
        setIsOverText(false);
        return;
      }

      const stgRect = stg.getBoundingClientRect();
      setMouse({
        x: e.clientX - stgRect.left,
        y: e.clientY - stgRect.top,
      });
    };

    window.addEventListener("mousemove", handleWindowMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleWindowMove);
  }, []);

  const maskRadius = mouse ? (isOverText ? 205 : 16) : 0;
  const clipCenter = mouse ? `${mouse.x}px ${mouse.y}px` : "50% 50%";

  return (
    <section ref={sectionRef} id="home" className="aqua-hero-section">
      <div ref={stageRef} className="aqua-mask-stage">
        {/* CAPA 1: Texto normal visible */}
        <div className="aqua-layer aqua-layer-base">
          <span
            className="aqua-side-label aqua-side-left"
            onMouseEnter={() => setIsOverText(true)}
            onMouseLeave={() => setIsOverText(false)}
          >
            {isEn ? "HOVER THE TITLE →" : "PASA EL CURSOR →"}
          </span>

          <div
            className="aqua-headline-hit"
            onMouseEnter={() => setIsOverText(true)}
            onMouseLeave={() => setIsOverText(false)}
          >
            <span className="aqua-mini-tag">CG</span>
            <h1 className="aqua-big-title">
              <span>{isEn ? "MULTI—" : "INGENIERO"}</span>
              <span>{isEn ? "DISCIPLINED" : "FULL-STACK"}</span>
              <span>{isEn ? "DEVELOPER" : "DEVELOPER"}</span>
            </h1>
          </div>

          <span
            className="aqua-side-label aqua-side-right"
            onMouseEnter={() => setIsOverText(true)}
            onMouseLeave={() => setIsOverText(false)}
          >
            {isEn ? "FROM IDEA TO PRODUCTION" : "DE IDEA A PRODUCCIÓN"}
          </span>
        </div>

        {/* CAPA 2: Mensaje oculto revelado dentro del círculo / bola */}
        <div
          className="aqua-layer aqua-layer-reveal"
          style={{
            clipPath: `circle(${maskRadius}px at ${clipCenter})`,
            WebkitClipPath: `circle(${maskRadius}px at ${clipCenter})`,
          }}
          aria-hidden="true"
        >
          <span className="aqua-side-label aqua-side-left">
            {isEn ? "EXPLORE MORE →" : "DESCUBRE MÁS →"}
          </span>

          <div className="aqua-headline-hit">
            <span className="aqua-mini-tag">CESAR_GOMEZ</span>
            <h1 className="aqua-big-title">
              <span>{isEn ? "CREATIVE" : "SOLUCIONES"}</span>
              <span>{isEn ? "PROBLEM" : "REALES EN"}</span>
              <span>{isEn ? "SOLVER" : "PRODUCCIÓN"}</span>
            </h1>
          </div>

          <span className="aqua-side-label aqua-side-right">
            {isEn ? "BUILT TO SCALE" : "DISEÑADO PARA ESCALAR"}
          </span>
        </div>

        <a
          href="#about"
          className="aqua-circle-down"
          aria-label={isEn ? "Scroll down" : "Bajar"}
        >
          <ArrowDownIcon size={20} />
        </a>
      </div>

      {/* Métricas que aparecen al hacer scroll */}
      <div
        ref={highlightsReveal.ref}
        className={`aqua-scroll-metrics reveal-block ${
          highlightsReveal.isVisible ? "is-visible" : ""
        }`}
      >
        <div className="metric-card">
          <span className="metric-number">14+</span>
          <span className="metric-label">
            {isEn ? "Years building software" : "Años desarrollando software"}
          </span>
        </div>
        <div className="metric-card">
          <span className="metric-number">Full-Stack</span>
          <span className="metric-label">React · Expo · Node.js · .NET</span>
        </div>
        <div className="metric-card">
          <span className="metric-number">iOS & Web</span>
          <span className="metric-label">
            {isEn ? "End-to-end production apps" : "Apps en producción"}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Home;
