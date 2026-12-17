import React, { useEffect, useRef, useState } from "react";
import { type LocalizerProps } from "../i18n/localizer";

const EMAIL = "cesargomez853@gmail.com";

export const Contact: React.FC<LocalizerProps> = ({ locale }) => {
  const isEn = String(locale).toLowerCase().startsWith("en");
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const resumeFileName = isEn
    ? "Cesar Gomez - Resume (EN - ATS).pdf"
    : "Cesar Gomez - Hoja de Vida (ES - ATS).pdf";

  const resumeHref = `${import.meta.env.BASE_URL}${encodeURIComponent(
    resumeFileName
  )}`;

  const qrLightSrc = `${import.meta.env.BASE_URL}qr-vcard-cesar-gomez-light.png`;
  const qrDarkSrc = `${import.meta.env.BASE_URL}qr-vcard-cesar-gomez-dark.png`;

  const statement = isEn
    ? "Have a **project** in mind or just want to say hello? Feel free to reach out! I am always open to new **opportunities** and **collaborations.**"
    : "¿Tienes un **proyecto** en mente o simplemente quieres saludar? ¡No dudes en ponerte en contacto conmigo! Estoy siempre abierto a nuevas **oportunidades** y **colaboraciones.**";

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

      // Si el usuario llegó al final de la página, revela todo el texto al 100%
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setProgress(1);
        return;
      }

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.92;
      const end = windowHeight * 0.45;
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="editorial-section">
      <header className="editorial-header">
        <div>
          <p className="editorial-eyebrow">
            {isEn ? "Contact" : "Contáctame"}
          </p>
          <h2 className="editorial-title">
            {isEn ? "Let's talk" : "Contáctame"}
          </h2>
        </div>
      </header>

      <div className="contact-grid">
        <div>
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

          <div className="hero-actions">
            <a href={`mailto:${EMAIL}`} className="btn-primary">
              Email: {EMAIL} ↗
            </a>
            <button
              type="button"
              className="btn-secondary"
              onClick={handleCopyEmail}
            >
              {copied
                ? isEn
                  ? "Copied ✓"
                  : "Copiado ✓"
                : isEn
                  ? "Copy email"
                  : "Copiar correo"}
            </button>
            <a
              href={resumeHref}
              download={resumeFileName}
              className="btn-secondary"
            >
              {isEn ? "Download Resume (PDF) ↓" : "Descargar CV (PDF) ↓"}
            </a>
          </div>
        </div>

        <aside className="qr-card">
          <h3>{isEn ? "Digital Business Card" : "Tarjeta de Contacto"}</h3>
          <span className="qr-subtitle">
            {isEn
              ? "Scan to save my contact info"
              : "Escanea para guardar mi contacto"}
          </span>

          <img
            src={qrLightSrc}
            alt={
              isEn
                ? "Cesar Gomez vCard QR Code"
                : "Código QR vCard de Cesar Gomez"
            }
            className="qr-img qr-img-light"
            loading="lazy"
          />
          <img
            src={qrDarkSrc}
            alt={
              isEn
                ? "Cesar Gomez vCard QR Code"
                : "Código QR vCard de Cesar Gomez"
            }
            className="qr-img qr-img-dark"
            loading="lazy"
          />

          <span className="qr-note">
            {isEn ? "vCard · Instant save" : "vCard · Guardado rápido"}
          </span>
        </aside>
      </div>
    </section>
  );
};

export default Contact;
