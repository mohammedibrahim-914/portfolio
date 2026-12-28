"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { ProjectArtwork } from "@/components/ProjectArtwork";

export function WorkShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = portfolio.projects[activeIndex];

  return (
    <div className="showcase">
      <div className="showcase-index" role="tablist" aria-label="Selected projects">
        {portfolio.projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={project.name}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`showcase-tab ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              <span className="showcase-tab-head">
                <span className="showcase-tab-title">{project.name}</span>
                <span className="showcase-tab-period">{project.period || "Prototype"}</span>
              </span>
              <span className="showcase-tab-cat">{project.category}</span>
            </button>
          );
        })}
      </div>

      <div className="showcase-stage" role="tabpanel" aria-label={active.name}>
        <div className="showcase-stage-inner" key={active.name}>
          <div className="showcase-visual">
            <ProjectArtwork name={active.name} />
          </div>
          <div className="showcase-copy">
            <div className="showcase-meta">
              {active.category}
              {active.credits ? ` · ${active.credits}` : ""}
            </div>
            <h3>{active.name}</h3>
            <p>{active.description}</p>
            <div className="showcase-foot">
              <span className="work-stack">{active.stack.join(" · ")}</span>
              <a
                href={active.href}
                className="inline-link"
                target="_blank"
                rel="noreferrer"
              >
                View repository <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
