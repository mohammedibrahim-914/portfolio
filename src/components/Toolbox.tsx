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
} from "simple-icons";
import { portfolio } from "@/data/portfolio";

const icons: Record<string, { title: string; path: string }> = {
  siPython, siJavascript, siTypescript, siReact, siNextdotjs, siFastapi,
  siSqlalchemy, siPostgresql, siSqlite, siGit, siGithub, siLinux,
};

export function Toolbox() {
  return (
    <div className="tool-grid">
      {portfolio.tools.map((tool) => {
        const icon = "icon" in tool ? icons[tool.icon] : null;
        return (
          <div className="tool-card" key={tool.name}>
            <span className="tool-icon" aria-hidden="true">
              {icon ? <svg viewBox="0 0 24 24" fill="currentColor"><path d={icon.path} /></svg> : <span className="tool-mark">{"mark" in tool ? tool.mark : "<>"}</span>}
            </span>
            <span className="tool-name">{tool.name}</span>
          </div>
        );
      })}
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
