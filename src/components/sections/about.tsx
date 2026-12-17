import React, { useEffect, useRef, useState } from "react";
import { type LocalizerProps } from "../i18n/localizer";

export const About: React.FC<LocalizerProps> = ({ locale }) => {
  const isEn = String(locale).toLowerCase().startsWith("en");
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  const resumeFileName = isEn
    ? "Cesar Gomez - Resume (EN - ATS).pdf"
    : "Cesar Gomez - Hoja de Vida (ES - ATS).pdf";

  const resumeHref = `${import.meta.env.BASE_URL}${encodeURIComponent(
    resumeFileName
  )}`;

  const statement = isEn
    ? "Full-Stack & Mobile **Developer** with 14+ years building **scalable** products, from SaaS platforms to production apps. Blending solid architecture with clean **technology** to deliver reliable user **experiences.**"
    : "Ingeniero Full-Stack y **Móvil** con más de 14 años construyendo productos **escalables**, desde plataformas SaaS hasta apps en producción. Combinando arquitectura sólida y **tecnología** limpia para entregar grandes **experiencias.**";

  const words = statement.split(" ").map((raw) => {
    const isBold = raw.includes("**");
    return {
      text: raw.replace(/\*\*/g, ""),
      isBold,
    };
  });

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.85;
      const end = windowHeight * 0.22;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="editorial-section about-statement-section"
    >
      <p
        className="statement-reveal-text"
        aria-label={statement.replace(/\*\*/g, "")}
      >
        {words.map((word, index) => {
          const threshold = index / words.length;
          const isLit = progress >= threshold;

          return (
            <span
              key={index}
              className={`statement-word ${word.isBold ? "is-bold" : ""} ${
                isLit ? "is-lit" : ""
              }`}
            >
              {word.text}{" "}
            </span>
          );
        })}
      </p>

      <div className="about-actions">
        <a
          href={resumeHref}
          download={resumeFileName}
          className="btn-primary"
        >
          {isEn ? "Download Resume (PDF) ↓" : "Descargar Hoja de Vida (PDF) ↓"}
        </a>
      </div>
    </section>
  );
};

export default About;
