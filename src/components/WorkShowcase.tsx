"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { portfolio } from "@/data/portfolio";
import { ProjectArtwork } from "@/components/ProjectArtwork";

export function WorkShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = portfolio.projects[activeIndex];

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % portfolio.projects.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (index - 1 + portfolio.projects.length) % portfolio.projects.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = portfolio.projects.length - 1;
    else return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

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
              id={`project-tab-${index}`}
              aria-controls="project-detail"
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              className={`showcase-tab ${isActive ? "is-active" : ""}`}
              ref={(element) => { tabRefs.current[index] = element; }}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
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

      <div className="showcase-stage" id="project-detail" role="tabpanel" aria-labelledby={`project-tab-${activeIndex}`} tabIndex={0}>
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
              <div className="work-stack" aria-label="Technology stack">
                {active.stack.map((technology) => <span className="work-stack-chip" key={technology}>{technology}</span>)}
              </div>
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
