import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { HeroTerminal } from "@/components/HeroTerminal";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { MagneticLink } from "@/components/MagneticLink";
import { Certifications, SocialLinks, Toolbox } from "@/components/Toolbox";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { Reveal } from "@/components/Reveal";
import { AmbientScene } from "@/components/AmbientScene";
import { GenerativePortrait } from "@/components/GenerativePortrait";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  return (
    <>
      <AmbientScene />
      <div className="bg-grid" aria-hidden="true" />
      <header className="topbar-wrap">
        <div className="topbar">
          <a className="wordmark" href="#home" aria-label="Mohammed Ibrahim, home">
            <span className="wordmark-prompt">~/</span>mohammed<span className="wordmark-cursor">_</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#tools">Stack</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#research">Research</a>
          </nav>
          <MagneticLink className="nav-cta" href="#contact">
            Contact <Arrow diagonal />
          </MagneticLink>
        </div>
      </header>

      <main>
        <div className="page-shell">
          <section className="hero" id="home">
            <div className="hero-copy">
              <div className="status-pill">
                <span className="status-dot" />
                <span>{portfolio.role}</span>
              </div>
              <h1>
                {portfolio.headline[0]}
                <br />
                <span className="highlight">{portfolio.headline[1]}</span>
              </h1>
              <p className="hero-intro">{portfolio.intro}</p>
              <div className="hero-actions">
                <MagneticLink className="button button-primary" href="#work">
                  Explore work <Arrow />
                </MagneticLink>
                <a
                  className="button button-ghost"
                  href={portfolio.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <Arrow diagonal />
                </a>
              </div>
              <div className="hero-metrics">
                {portfolio.metrics.map((metric) => (
                  <div className="metric" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <HeroTerminal />
          </section>

          <section className="work section" id="work">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-index">01</span>
                  <span className="heading-rule" />
                  <span>SELECTED WORK</span>
                </div>
                <h2>Systems, products &amp; builds.</h2>
              </div>
              <p>
                Full-stack applications, workflow automation engines, and applied AI prototypes built from logic to interface.
              </p>
            </div>

            <div className="project-list">
              {portfolio.projects.map((project) => (
                <Reveal key={project.number}>
                  <article className={`project-card tone-${project.tone}`}>
                    <div className="project-visual">
                      <div className="visual-grid" />
                      <ProjectArtwork name={project.name} />
                      <span className="project-number">/{project.number}</span>
                      <span className={`visual-stamp ${project.status === "ACTIVE" ? "is-active" : ""}`}>
                        <i />
                        {project.status}
                      </span>
                    </div>
                    <div className="project-info">
                      <div className="project-category">{project.category}</div>
                      <h3>{project.name}</h3>
                      <div className="project-byline">
                        {project.period ? `${project.period} · ` : ""}
                        {project.credits}
                      </div>
                      <p>{project.description}</p>
                      <div className="project-stack" aria-label="Technologies used">
                        {project.stack.map((tech) => (
                          <span className="tech-tag" key={tech}>{tech}</span>
                        ))}
                      </div>
                      <a href={project.href} className="project-link" target="_blank" rel="noreferrer">
                        View repository <Arrow diagonal />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="toolbox section" id="tools">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-index">02</span>
                  <span className="heading-rule" />
                  <span>TECH STACK</span>
                </div>
                <h2>Tools I ship with.</h2>
              </div>
              <p>
                Languages, frameworks, databases, and developer tooling across my full-stack and AI projects.
              </p>
            </div>
            <Reveal>
              <Toolbox />
            </Reveal>
          </section>

          <section className="about section" id="about">
            <GenerativePortrait />
            <div className="about-copy">
              <div className="eyebrow">
                <span className="eyebrow-index">03</span>
                <span className="heading-rule" />
                <span>ABOUT</span>
              </div>
              <h2>
                Curious by nature.
                <br />
                <span>Engineer by practice.</span>
              </h2>
              {portfolio.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="principles">
                {portfolio.principles.map((principle, index) => (
                  <span key={principle}>
                    <b>{String(index + 1).padStart(2, "0")}</b> {principle}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="experience section" id="experience">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-index">04</span>
                  <span className="heading-rule" />
                  <span>EXPERIENCE &amp; LEADERSHIP</span>
                </div>
                <h2>Learning by shipping.</h2>
              </div>
              <p>
                Technical leadership, campus coordination, and tutoring roles across university and community settings.
              </p>
            </div>
            <div className="experience-timeline">
              {portfolio.experience.map((item, index) => (
                <Reveal key={item.role}>
                  <article className="experience-card">
                    <div className="timeline-marker" aria-hidden="true">
                      <span className="timeline-dot" />
                    </div>
                    <div className="experience-content">
                      <div className="experience-top">
                        <span className="experience-period">{item.period}</span>
                        <span className="experience-location">{item.location}</span>
                      </div>
                      <div className="experience-title-row">
                        <span className="experience-index">{String(index + 1).padStart(2, "0")}</span>
                        <h3>{item.role}</h3>
                      </div>
                      <div className="experience-org">
                        {item.affiliations.map((affiliation) => (
                          <span className="experience-affiliation" key={affiliation.name}>
                            <span className={`organization-logo ${affiliation.style}`} aria-hidden="true">
                              <Image className="organization-logo-image" src={affiliation.logo} alt="" fill sizes="48px" />
                            </span>
                            <span>{affiliation.name}</span>
                          </span>
                        ))}
                      </div>
                      <p>{item.details}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="research section" id="research">
            <div className="eyebrow">
              <span className="eyebrow-index">05</span>
              <span className="heading-rule" />
              <span>RESEARCH</span>
            </div>
            <Reveal>
              <div className="research-card">
                <div className="research-top-row">
                  <div className="research-status">
                    <span className="status-dot" />
                    {portfolio.research.status}
                  </div>
                  <span className="research-hash">SHA-256 · MS-{portfolio.research.manuscript}</span>
                </div>
                <h2>{portfolio.research.title}</h2>
                <p>{portfolio.research.details}</p>
                <div className="research-meta">
                  <span>{portfolio.research.venue}</span>
                  <span>{portfolio.research.date}</span>
                  <span>MANUSCRIPT #{portfolio.research.manuscript}</span>
                </div>
              </div>
            </Reveal>
          </section>

          <section className="education section" id="education">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-index">06</span>
                  <span className="heading-rule" />
                  <span>EDUCATION &amp; CERTS</span>
                </div>
                <h2>Building the foundations.</h2>
              </div>
              <p>
                Computer Engineering studies backed by coursework in AI, data, security, and software design.
              </p>
            </div>
            <div className="education-grid">
              {portfolio.education.map((item) => (
                <Reveal key={item.institution}>
                  <article className="education-card">
                    <div className="education-period">{item.period}</div>
                    <h3>{item.degree}</h3>
                    <div className="education-school">
                      {item.institution} <span>·</span> {item.location}
                    </div>
                    <p>{item.details}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="certifications">
              <div className="tool-group-label">Certifications</div>
              <Reveal>
                <Certifications />
              </Reveal>
            </div>
          </section>

          <section className="contact" id="contact">
            <div className="eyebrow">
              <span className="status-dot" />
              <span>START A CONVERSATION</span>
            </div>
            <h2>
              Have something worth
              <br />
              building? <span>Let&apos;s talk.</span>
            </h2>
            <p>
              I&apos;m open to internships, thoughtful collaborations, and conversations about AI, full-stack systems, and developer tools.
            </p>
            <div className="contact-actions">
              <MagneticLink className="button button-primary" href={`mailto:${portfolio.email}`}>
                Send an email <Arrow diagonal />
              </MagneticLink>
              <CopyEmailButton email={portfolio.email} />
            </div>
          </section>

          <footer className="footer">
            <a className="wordmark" href="#home">
              <span className="wordmark-prompt">~/</span>mohammed
            </a>
            <span>{portfolio.location} · Built with Next.js &amp; TypeScript</span>
            <SocialLinks />
            <span className="footer-year">© 2026</span>
          </footer>
        </div>
      </main>
    </>
  );
}
