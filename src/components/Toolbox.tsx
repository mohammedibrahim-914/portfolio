"use client";

import { useState } from "react";
import Image from "next/image";
import {
  siPython,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siFastapi,
  siSqlalchemy,
  siPostgresql,
  siSqlite,
  siGit,
  siGithub,
  siLinux,
  siInstagram,
  siAnthropic,
  siGoogle,
} from "simple-icons";
import { portfolio } from "@/data/portfolio";

const icons: Record<string, { title: string; path: string }> = {
  siPython, siJavascript, siTypescript, siReact, siNextdotjs, siFastapi,
  siSqlalchemy, siPostgresql, siSqlite, siGit, siGithub, siLinux,
};

const FILTERS = ["All", "Languages", "Frameworks & APIs", "Data & Storage", "DevOps & Tooling"] as const;
type Filter = (typeof FILTERS)[number];

export function Toolbox() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All"
      ? portfolio.tools
      : portfolio.tools.filter((tool) => tool.group === filter);

  return (
    <div className="stack-browser">
      <div className="stack-tabs" role="tablist" aria-label="Filter technologies">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            className={`stack-tab ${filter === item ? "is-active" : ""}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="stack-grid" role="tabpanel" aria-label={filter}>
        {visible.map((tool) => {
          const icon = "icon" in tool ? icons[tool.icon] : null;
          return (
            <div className="stack-item" key={tool.name}>
              <span className="stack-icon" aria-hidden="true">
                {icon ? (
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d={icon.path} /></svg>
                ) : (
                  <span className="stack-mark">{"mark" in tool ? tool.mark : "<>"}</span>
                )}
              </span>
              <span className="stack-copy">
                <span className="stack-name">{tool.name}</span>
                <span className="stack-group">{tool.group}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SocialLinks() {
  const linkedinIcon = {
    path: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z",
  };
  const links = [
    { label: "GitHub", href: portfolio.github, icon: siGithub },
    { label: "LinkedIn", href: portfolio.linkedin, icon: linkedinIcon },
    { label: "Instagram", href: portfolio.instagram, icon: siInstagram },
  ];
  return (
    <div className="social-links">
      {links.map(({ label, href, icon }) => (
        <a href={href} aria-label={label} key={label} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
        </a>
      ))}
    </div>
  );
}

function AwardIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="9" r="6" stroke="currentColor" strokeWidth="1.7" />
      <path d="m8.4 14-1.1 7 4.7-2.5 4.7 2.5-1.1-7M9.7 9.2l1.5 1.5 3.2-3.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Certifications() {
  return (
    <div className="certification-list">
      <svg aria-hidden="true" width="0" height="0" className="icon-filter-defs">
        <defs>
          <filter id="preply-monochrome" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 0.65  0 0 0 0 0.65  0 0 0 0 0.65  -1 0 0 0 1" />
          </filter>
        </defs>
      </svg>
      {portfolio.certifications.map((certification) => {
        const [name, issuer = "Certificate"] = certification.split(" · ");
        const issuerIcon = issuer === "Google" ? siGoogle : issuer === "Anthropic" ? siAnthropic : null;
        return (
          <article className="certification-card" key={certification}>
            <span className={`certification-icon ${issuer.toLowerCase()}`} aria-hidden="true">
              {issuerIcon ? <svg viewBox="0 0 24 24" fill="currentColor"><path d={issuerIcon.path} /></svg> : issuer === "Preply" ? <Image src="/organizations/preply.png" alt="" width={18} height={18} /> : <AwardIcon />}
            </span>
            <span className="certification-copy"><strong>{name}</strong><small>{issuer}</small></span>
          </article>
        );
      })}
    </div>
  );
}
