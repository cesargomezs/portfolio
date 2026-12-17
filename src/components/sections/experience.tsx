import React from "react";
import { type LocalizerProps, i18n as t } from "../i18n/localizer";
import "../../styles/editorialPortfolio.css";

export const Experience: React.FC<LocalizerProps> = ({ locale }) => {
  const exp = t[locale].experiences as Record<string, any>;

  const totalItems = Array.isArray(exp.companiesName)
    ? exp.companiesName.length
    : 0;

  const descriptionKeys = [
    "companiesDescriptions01",
    "companiesDescriptions11",
    "companiesDescriptions21",
    "companiesDescriptions31",
    "companiesDescriptions41",
    "companiesDescriptions51",
    "companiesDescriptions61",
    "companiesDescriptions71",
    "companiesDescriptions81",
    "companiesDescriptions91",
  ];

  const items = Array.from({ length: totalItems }, (_, index) => {
    const rawDesc = exp[descriptionKeys[index]];
    const lines = Array.isArray(rawDesc)
      ? rawDesc
      : rawDesc
        ? [String(rawDesc)]
        : [];

    return {
      role: exp.companiesRoles?.[index] ?? "",
      company: exp.companiesName?.[index] ?? "",
      duration: exp.companiesDurations?.[index] ?? "",
      title: exp.companiesTittle?.[index] ?? "",
      lines,
    };
  });

  return (
    <section id="experience" className="editorial-section">
      <header className="editorial-header">
        <div>
          <p className="editorial-eyebrow">{exp.title}</p>
          <h2 className="editorial-title">{exp.title}</h2>
        </div>
      </header>

      <p className="editorial-body">{exp.paragraph1}</p>

      <div className="editorial-list" role="list">
        {items.map((item, idx) => (
          <div
            key={`${item.company}-${idx}`}
            className="editorial-row exp-row"
            role="listitem"
          >
            <div className="row-main">
              {item.role && <span className="row-title">{item.role}</span>}
              {item.company && (
                <span className="row-company">{item.company}</span>
              )}
              {item.title && (
                <strong className="row-highlight">{item.title}</strong>
              )}
              {item.lines.length > 0 && (
                <div className="row-summary">
                  {item.lines.map((line: string, lineIdx: number) => (
                    <p key={lineIdx} style={{ margin: "0.25rem 0 0" }}>
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>
            {item.duration && (
              <span className="row-year">{item.duration}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
