import React, { useEffect, useState } from "react";
import { CloseIcon } from "./Icons";

interface FloatingDockMenuProps {
  isEn?: boolean;
  onScrollStateChange?: (isScrolled: boolean) => void;
}

export const FloatingDockMenu: React.FC<FloatingDockMenuProps> = ({
  isEn = false,
  onScrollStateChange,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 140;
      setIsScrolled(scrolled);
      onScrollStateChange?.(scrolled);
      if (!scrolled) {
        setOpen(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [onScrollStateChange]);

  const navItems = [
    { href: "#home", label: isEn ? "Home" : "Inicio" },
    { href: "#about", label: isEn ? "About" : "Acerca de mí" },
    { href: "#projects", label: isEn ? "Projects" : "Portafolio" },
    { href: "#experience", label: isEn ? "Experience" : "Experiencia" },
    { href: "#contact", label: isEn ? "Contact" : "Contacto" },
  ];

  if (!isScrolled) return null;

  return (
    <div className="floating-dock-wrapper">
      {open && (
        <nav className="floating-dock-menu" aria-label="Navegación rápida">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="floating-dock-link"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      <button
        type="button"
        className="floating-circle-btn"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? (isEn ? "Close menu" : "Cerrar menú") : (isEn ? "Open menu" : "Abrir menú")}
        aria-expanded={open}
      >
        {open ? (
          <CloseIcon size={18} />
        ) : (
          <span className="dock-two-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        )}
      </button>
    </div>
  );
};
