import React, { useEffect, useRef, useState } from "react";
import { type LocalizerProps } from "../i18n/localizer";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { ArrowDownIcon } from "../Icons";

export const Home: React.FC<LocalizerProps> = ({ locale }) => {
  const isEn = String(locale).toLowerCase().startsWith("en");
  const sectionRef = useRef<HTMLElement | null>(null);
  const revealLayerRef = useRef<HTMLDivElement | null>(null);

  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [isOverText, setIsOverText] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [touchLockedOpen, setTouchLockedOpen] = useState(false);

  const touchMovedRef = useRef(false);
  const highlightsReveal = useScrollReveal<HTMLDivElement>(0.15);

  useEffect(() => {
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const updateTouch = () => setIsTouchDevice(coarseQuery.matches);
    updateTouch();
    coarseQuery.addEventListener("change", updateTouch);
    return () => coarseQuery.removeEventListener("change", updateTouch);
  }, []);

  // Seguimiento de mouse en escritorio
  useEffect(() => {
    const handleWindowMove = (e: MouseEvent) => {
      if (isTouchDevice) return;
      const sec = sectionRef.current;
      const layer = revealLayerRef.current;
      if (!sec || !layer) return;

      const secRect = sec.getBoundingClientRect();
      const insideSection =
        e.clientX >= secRect.left &&
        e.clientX <= secRect.right &&
        e.clientY >= secRect.top &&
        e.clientY <= secRect.bottom;

      if (!insideSection) {
        setPointer(null);
        setIsOverText(false);
        return;
      }

      const layerRect = layer.getBoundingClientRect();
      setPointer({
        x: e.clientX - layerRect.left,
        y: e.clientY - layerRect.top,
      });
    };

    window.addEventListener("mousemove", handleWindowMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleWindowMove);
  }, [isTouchDevice]);

  // En móvil, cerrar el círculo fijado por tap si el usuario empieza a hacer scroll
  useEffect(() => {
    if (!touchLockedOpen) return;
    const handleScroll = () => {
      setTouchLockedOpen(false);
      setIsOverText(false);
      setPointer(null);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [touchLockedOpen]);

  const updateTouchCoords = (touch: React.Touch) => {
    const layer = revealLayerRef.current;
    if (!layer) return;
    const rect = layer.getBoundingClientRect();
    setPointer({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    touchMovedRef.current = false;
    setIsTouchDevice(true);
    setTouchLockedOpen(false);
    setIsOverText(true);
    updateTouchCoords(e.touches[0]);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    touchMovedRef.current = true;
    setIsOverText(true);
    updateTouchCoords(e.touches[0]);
  };

  const handleTouchEnd = () => {
    if (touchMovedRef.current) {
      // Si arrastró el dedo, cerramos suavemente al soltar
      setIsOverText(false);
      setPointer(null);
      return;
    }

    // Si fue un toque rápido (tap), alterna entre abierto al centro y cerrado
    if (touchLockedOpen) {
      setTouchLockedOpen(false);
      setIsOverText(false);
      setPointer(null);
    } else {
      const layer = revealLayerRef.current;
      if (layer) {
        const rect = layer.getBoundingClientRect();
        setPointer({ x: rect.width / 2, y: rect.height / 2 });
      }
      setTouchLockedOpen(true);
      setIsOverText(true);
    }
  };

  const activeRadius = isTouchDevice ? 140 : 205;
  const idleRadius = isTouchDevice ? 0 : 16;
  const maskRadius = pointer ? (isOverText ? activeRadius : idleRadius) : 0;
  const clipCenter = pointer ? `${pointer.x}px ${pointer.y}px` : "50% 50%";

  return (
    <section ref={sectionRef} id="home" className="aqua-hero-section">
      <div className="aqua-mask-stage">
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
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <span className="aqua-mini-tag">CG</span>
            <h1 className="aqua-big-title">
              <span>{isEn ? "MULTI—" : "INGENIERO"}</span>
              <span>{isEn ? "DISCIPLINED" : "FULL-STACK"}</span>
              <span>{isEn ? "DEVELOPER" : "DEVELOPER"}</span>
            </h1>
            <span className="aqua-mobile-hint">
              {isEn ? "Tap or drag the title" : "Toca o desliza el título"}
            </span>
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
          ref={revealLayerRef}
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
            <span className="aqua-mobile-hint">
              {isEn ? "Tap again to close" : "Toca de nuevo para cerrar"}
            </span>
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
