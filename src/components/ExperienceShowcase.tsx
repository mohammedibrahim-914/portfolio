"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";

export function ExperienceShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = portfolio.experience[activeIndex];

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % portfolio.experience.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (index - 1 + portfolio.experience.length) % portfolio.experience.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = portfolio.experience.length - 1;
    else return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="showcase experience-showcase">
      <div className="showcase-index" role="tablist" aria-label="Experience and leadership roles">
        {portfolio.experience.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.role}
              type="button"
              role="tab"
              id={`experience-tab-${index}`}
              aria-controls="experience-detail"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              className={`showcase-tab ${isActive ? "is-active" : ""}`}
              ref={(element) => { tabRefs.current[index] = element; }}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="showcase-tab-head">
                <span className="showcase-tab-title">{item.role}</span>
                <span className="showcase-tab-period">{item.period}</span>
              </span>
              <span className="showcase-tab-cat">{item.organization}</span>
            </button>
          );
        })}
      </div>

      <div className="showcase-stage experience-stage" id="experience-detail" role="tabpanel" aria-labelledby={`experience-tab-${activeIndex}`} tabIndex={0}>
        <article className="showcase-stage-inner" key={active.role}>
          <div className="experience-stage-topline">
            <span>{active.period}</span>
            <span>{active.location}</span>
          </div>
          <div className="showcase-copy">
            <div className="showcase-meta">Leadership and experience</div>
            <h3>{active.role}</h3>
            <div className="experience-stage-affiliations">
              {active.affiliations.map((affiliation) => (
                <span className="experience-affiliation" key={affiliation.name}>
                  <span className={`organization-logo ${affiliation.style}`} aria-hidden="true">
                    <Image className="organization-logo-image" src={affiliation.logo} alt="" fill sizes="40px" />
                  </span>
                  <span>{affiliation.name}</span>
                </span>
              ))}
            </div>
            <p>{active.details}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
