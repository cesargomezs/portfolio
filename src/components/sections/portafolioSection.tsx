import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { type LocalizerProps } from "../i18n/localizer";
import { projectsData, type ProjectItem } from "../data/projectsData";

export const PortafolioSection: React.FC<LocalizerProps> = ({ locale }) => {
  const isEn = String(locale).toLowerCase().startsWith("en");
  const allLabel = isEn ? "All" : "Todos";

  const [activeCategory, setActiveCategory] = useState<string>(allLabel);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Estado exclusivo para el mazo interactivo en móvil (<= 860px)
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth <= 860 : false
  );
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const handleChange = () => setIsMobile(mq.matches);
    handleChange();
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Actualiza el filtro "All / Todos" si el usuario cambia de idioma
  useEffect(() => {
    setActiveCategory((prev) =>
      prev === "All" || prev === "Todos" ? allLabel : prev
    );
  }, [allLabel]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projectsData.map((p) => p.category)));
    return [allLabel, ...unique];
  }, [allLabel]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === allLabel) return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory, allLabel]);

  // Reinicia el índice del mazo móvil al cambiar de filtro
  useEffect(() => {
    setActiveCardIndex(0);
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedProject) return -1;
    return filteredProjects.findIndex((p) => p.id === selectedProject.id);
  }, [selectedProject, filteredProjects]);

  const handleNavigateDrawer = (direction: "prev" | "next") => {
    if (selectedIndex === -1 || filteredProjects.length <= 1) return;
    const nextIndex =
      direction === "next"
        ? (selectedIndex + 1) % filteredProjects.length
        : (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
    setCopiedUrl(false);
  };

  const handleStepMobileDeck = (direction: "prev" | "next") => {
    if (filteredProjects.length <= 1) return;
    setActiveCardIndex((prev) =>
      direction === "next"
        ? (prev + 1) % filteredProjects.length
        : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const handleDeckTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobile || filteredProjects.length <= 1) return;
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleDeckTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobile || touchStartXRef.current === null || filteredProjects.length <= 1) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      handleStepMobileDeck(deltaX < 0 ? "next" : "prev");
    }
  };

  const getMobileCardSlot = (index: number): string => {
    const len = filteredProjects.length;
    if (len === 1 || index === activeCardIndex) return "is-slot-active";
    if (len === 2) return "is-slot-next";
    if (index === (activeCardIndex - 1 + len) % len) return "is-slot-prev";
    if (index === (activeCardIndex + 1) % len) return "is-slot-next";
    return "is-slot-hidden";
  };

  // Cerrar con Escape y bloquear scroll de fondo cuando el drawer está abierto
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
      if (e.key === "ArrowRight") handleNavigateDrawer("next");
      if (e.key === "ArrowLeft") handleNavigateDrawer("prev");
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, selectedIndex, filteredProjects]);

  const handleCopyLink = async (url?: string) => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      setCopiedUrl(false);
    }
  };

  const formatTwoDigits = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="projects" className="editorial-section">
      <header className="editorial-header">
        <div>
          <p className="editorial-eyebrow">
            {isEn ? "Selected Work" : "Trabajo Seleccionado"}
          </p>
          <h2 className="editorial-title">
            {isEn ? "Projects & Architecture" : "Proyectos y Arquitectura"}
          </h2>
        </div>

        <div className="editorial-filters" role="tablist">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${
                activeCategory === category ? "is-active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      {/* Abanico web intacto + mazo apilado interactivo en móvil */}
      <div
        className={`deck-stage ${
          filteredProjects.length === 1 ? "is-single" : ""
        }`}
        onTouchStart={handleDeckTouchStart}
        onTouchEnd={handleDeckTouchEnd}
      >
        {filteredProjects.map((project, index) => {
          const mobileSlotClass = isMobile ? getMobileCardSlot(index) : "";

          return (
            <button
              key={project.id}
              type="button"
              className={`playing-card ${mobileSlotClass}`}
              onClick={() => {
                if (isMobile && index !== activeCardIndex) {
                  setActiveCardIndex(index);
                  return;
                }
                setSelectedProject(project);
                setCopiedUrl(false);
              }}
            >
              <div className="card-corner-top">
                <span className="card-index">0{index + 1}</span>
                <span className="card-cat">{project.category}</span>
              </div>

              <div className="card-logo-center">
                {project.logo ? (
                  <img
                    src={project.logo}
                    alt={`Logo ${project.title}`}
                    className="card-logo-img"
                  />
                ) : (
                  <span className="card-logo-fallback">
                    {project.title.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>

              <div className="card-footer">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-desc">
                  {isEn ? project.summary.en : project.summary.es}
                </p>

                <div className="card-bottom-row">
                  <div className="card-mini-tags">
                    {project.stack.slice(0, 2).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="card-year-arrow">{project.year} ↗</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Controles del mazo solo en móvil */}
      {isMobile && filteredProjects.length > 1 && (
        <div className="mobile-deck-controls">
          <div className="mobile-deck-bar">
            <button
              type="button"
              className="mobile-deck-arrow"
              onClick={() => handleStepMobileDeck("prev")}
              aria-label={isEn ? "Previous project" : "Proyecto anterior"}
            >
              ‹
            </button>

            <div className="mobile-deck-pill">
              <span className="mobile-deck-counter">
                <strong>{formatTwoDigits(activeCardIndex + 1)}</strong>
                {" / "}
                {formatTwoDigits(filteredProjects.length)}
              </span>

              <div className="mobile-deck-dots" aria-hidden="true">
                {filteredProjects.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    className={`mobile-deck-dot ${
                      index === activeCardIndex ? "is-active" : ""
                    }`}
                    onClick={() => setActiveCardIndex(index)}
                    tabIndex={-1}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="mobile-deck-arrow"
              onClick={() => handleStepMobileDeck("next")}
              aria-label={isEn ? "Next project" : "Siguiente proyecto"}
            >
              ›
            </button>
          </div>

          <p className="mobile-deck-hint">
            {isEn
              ? "Swipe cards or tap the sides to explore"
              : "Desliza las cartas o toca las laterales para explorar"}
          </p>
        </div>
      )}

      {/* Drawer lateral con Portal */}
      {selectedProject &&
        createPortal(
          <div
            className="drawer-backdrop"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
          >
            <aside
              className="drawer-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-top">
                <span className="drawer-category">
                  {selectedProject.category} · {selectedProject.year}
                </span>

                <div className="drawer-nav-controls">
                  {filteredProjects.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="drawer-close"
                        onClick={() => handleNavigateDrawer("prev")}
                        aria-label={isEn ? "Previous project" : "Proyecto anterior"}
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="drawer-close"
                        onClick={() => handleNavigateDrawer("next")}
                        aria-label={isEn ? "Next project" : "Siguiente proyecto"}
                      >
                        →
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="drawer-close"
                    onClick={() => setSelectedProject(null)}
                    aria-label={isEn ? "Close" : "Cerrar"}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="drawer-title-row">
                {selectedProject.logo && (
                  <img
                    src={selectedProject.logo}
                    alt={`Logo ${selectedProject.title}`}
                    className="drawer-logo"
                  />
                )}
                <h3 id="drawer-project-title" className="drawer-title">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="drawer-lead">
                {isEn ? selectedProject.summary.en : selectedProject.summary.es}
              </p>

              {selectedProject.previewImage && (
                <div className="drawer-preview-box">
                  <img
                    src={selectedProject.previewImage}
                    alt={selectedProject.title}
                    className="drawer-preview-img"
                  />
                </div>
              )}

              <div className="drawer-block">
                <h4>{isEn ? "The Problem" : "El Problema"}</h4>
                <p>
                  {isEn ? selectedProject.problem.en : selectedProject.problem.es}
                </p>
              </div>

              <div className="drawer-block">
                <h4>
                  {isEn ? "Architecture & Solution" : "Arquitectura y Solución"}
                </h4>
                <p>
                  {isEn
                    ? selectedProject.architecture.en
                    : selectedProject.architecture.es}
                </p>
              </div>

              <div className="drawer-block">
                <h4>Stack</h4>
                <div className="drawer-stack">
                  {selectedProject.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="drawer-actions">
                {selectedProject.liveUrl && (
                  <>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      {isEn ? "Visit site ↗" : "Visitar sitio ↗"}
                    </a>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => handleCopyLink(selectedProject.liveUrl)}
                    >
                      {copiedUrl
                        ? isEn
                          ? "Link copied ✓"
                          : "Enlace copiado ✓"
                        : isEn
                          ? "Copy link"
                          : "Copiar enlace"}
                    </button>
                  </>
                )}

                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </aside>
          </div>,
          document.body
        )}
    </section>
  );
};

export default PortafolioSection;
