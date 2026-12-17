import React, { useEffect, useState } from "react";
import { type LocalizerProps } from "../i18n/localizer";
import { useAppDispatch } from "../redux/hooks";
import { localize } from "../redux/localizer";
import "../../styles/editorialPortfolio.css";

export const Navbar: React.FC<LocalizerProps> = ({ locale }) => {
  const dispatch = useAppDispatch();
  const isEn = String(locale).toLowerCase().startsWith("en");
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === "undefined") return false;
    return (
      document.documentElement.getAttribute("data-theme") === "dark" ||
      document.body.classList.contains("dark")
    );
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.setAttribute("data-theme", "dark");
      document.body.classList.add("dark");
    } else {
      root.setAttribute("data-theme", "light");
      document.body.classList.remove("dark");
    }
  }, [isDark]);

  const handleLanguageChange = (nextLocale: "es-419" | "en-US") => {
    dispatch(localize({ locale: nextLocale }));
  };

  return (
    <header className="aqua-navbar">
      <div className="aqua-nav-left">
        <a href="#home" className="aqua-monogram">
          CG
        </a>
      </div>

      <span className="aqua-nav-center">
        {isEn ? "FULL-STACK & MOBILE ENGINEER" : "INGENIERO FULL-STACK & MÓVIL"}
      </span>

      <div className="aqua-nav-right">
        <div className="aqua-nav-controls">
          <button
            type="button"
            onClick={() => handleLanguageChange("es-419")}
            aria-pressed={!isEn}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => handleLanguageChange("en-US")}
            aria-pressed={isEn}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? "Switch to light mode" : "Cambiar a modo oscuro"}
          >
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
