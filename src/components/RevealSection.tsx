import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface RevealSectionProps {
  children: React.ReactNode;
  delayMs?: number;
}

export const RevealSection: React.FC<RevealSectionProps> = ({
  children,
  delayMs = 0,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.12);

  return (
    <div
      ref={ref}
      className={`reveal-block ${isVisible ? "is-visible" : ""}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};
