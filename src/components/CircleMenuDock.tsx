import React, { useEffect, useState } from "react";
import { type LocalizerProps } from "./i18n/localizer";
import "../styles/editorialPortfolio.css";

interface CircleMenuDockProps extends LocalizerProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function detectDarkTheme(): boolean {
  if (typeof document === "undefined") return false;
  const root = document.documentElement;
  const body = document.body;
  const attrTheme =
    root.getAttribute("data-theme") ||
    body.getAttribute("data-theme") ||
    root.getAttribute("class") ||
    body.getAttribute("class") ||
    "";

  if (/dark/i.test(attrTheme)) return true;
  if (/light/i.test(attrTheme)) return false;

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

export const CircleMenuDock: React.FC<CircleMenuDockProps> = ({
  locale,
  isOpen,
  onToggle,
  onClose,
}) => {
  const isEn = String(locale).toLowerCase().startsWith("en");
  const [activeHash, setActiveHash] = useState<string>("#home");
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const [isDarkPage, setIsDarkPage] = useState<boolean>(() => detectDarkTheme());

  const navItems = [
    { href: "#home", label: isEn ? "Home" : "Inicio" },
    { href: "#about", label: isEn ? "About" : "Acerca de mí" },
    { href: "#projects", label: isEn ? "Work" : "Portafolio" },
    { href: "#experience", label: isEn ? "Experience" : "Experiencia" },
    { href: "#contact", label: isEn ? "Contact" : "Contacto" },
  ];

  useEffect(() => {
    const updateTheme = () => setIsDarkPage(detectDarkTheme());
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener("change", updateTheme);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", updateTheme);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash) {
        setActiveHash(window.location.hash);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setCursorPos(null);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isOpen, onClose]);

  const menuThemeClass = isDarkPage ? "is-menu-light" : "is-menu-dark";
  const ballClass = isDarkPage ? "is-dark-ball" : "is-light-ball";

  return (
    <>
      {!isOpen && (
        <div className="floating-dock-wrapper">
          <button
            type="button"
            className="floating-circle-btn"
            onClick={onToggle}
            aria-label={isEn ? "Open navigation menu" : "Abrir menú de navegación"}
            aria-expanded={isOpen}
          >
            <span className="dock-two-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      )}

      {isOpen && (
        <div
          className="circle-menu-backdrop"
          onClick={onClose}
          aria-hidden="true"
        >
          {cursorPos && (
            <div
              className={`adaptive-cursor-ball ${ballClass}`}
              style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
            />
          )}

          <aside
            className={`circle-menu-drawer is-open ${menuThemeClass}`}
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? "Navigation menu" : "Menú de navegación"}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="circle-menu-eyebrow">
              {isEn ? "NAVIGATION" : "NAVEGACIÓN"}
            </span>

            <nav className="circle-menu-nav">
              {navItems.map((item) => {
                const isCurrent = activeHash === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`circle-menu-link ${
                      isCurrent ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setActiveHash(item.href);
                      onClose();
                    }}
                  >
                    <span className="circle-menu-dot" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="circle-menu-footer">
              <span className="circle-menu-footer-label">
                {isEn ? "GET IN TOUCH" : "CONTACTO"}
              </span>
              <div className="circle-menu-socials">
                <a href="mailto:cesargomez853@gmail.com">Email</a>
                <a
                  href="https://github.com/cesargomezs"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://viviendoenusa.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Viviendo en USA
                </a>
                <a
                  href="https://picktimebook.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Pick-Time Book
                </a>
                <a
                  href="https://tutyyeyasweets.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Tuty & Yeya Sweets
                </a>
              </div>
            </div>

            <button
              type="button"
              className="circle-menu-close-btn"
              onClick={onClose}
              aria-label={
                isEn ? "Close navigation menu" : "Cerrar menú de navegación"
              }
            >
              ✕
            </button>
          </aside>
        </div>
      )}
    </>
  );
};

export default CircleMenuDock;
