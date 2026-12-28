import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { TechFieldScene } from "@/components/TechFieldScene";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { MagneticLink } from "@/components/MagneticLink";
import { Certifications, SocialLinks, Toolbox } from "@/components/Toolbox";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { Reveal } from "@/components/Reveal";
import { GenerativePortrait } from "@/components/GenerativePortrait";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero" id="home">
          <TechFieldScene />
          <div className="hero-vignette" aria-hidden="true" />
          <div className="hero-content">
            <h1>Mohammed Ibrahim</h1>
            <p className="hero-summary">
              Computer Engineering student building full-stack software, workflow engines, and practical AI systems.
            </p>
            <MagneticLink className="button-primary" href="#work">
              Explore work <span aria-hidden="true">→</span>
            </MagneticLink>
          </div>
        </section>

        <div className="page-shell">
          <section className="section" id="work">
            <div className="section-header">
              <h2>Selected work</h2>
              <p className="section-note">
                Software prototypes, full-stack platforms, and blockchain learning tools built from underlying logic to interface.
              </p>
            </div>

            <div className="work-list">
              {portfolio.projects.map((project) => (
                <Reveal key={project.name}>
                  <article className="work-row">
                    <div>
                      <div className="work-meta">
                        {project.category}
                        {project.period ? ` · ${project.period}` : ""}
                        {project.credits ? ` · ${project.credits}` : ""}
                      </div>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                      <div className="work-foot">
                        <span className="work-stack">{project.stack.join(" · ")}</span>
                        <a
                          href={project.href}
                          className="inline-link"
                          target="_blank"
                          rel="noreferrer"
                        >
                          View repository <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                    <div className="work-visual">
                      <ProjectArtwork name={project.name} />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="section" id="about">
            <div className="about-grid">
              <GenerativePortrait />
              <div className="about-copy">
                <h2>About</h2>
                {portfolio.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="principles-list">
                  {portfolio.principles.map((principle) => (
                    <span key={principle}>{principle}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="stack">
            <div className="section-header">
              <h2>Technical stack</h2>
              <p className="section-note">
                Languages, frameworks, databases, and development tools used across my projects.
              </p>
            </div>
            <Reveal>
              <Toolbox />
            </Reveal>
          </section>

          <section className="section" id="experience">
            <div className="section-header">
              <h2>Experience</h2>
              <p className="section-note">
                Technical leadership, campus coordination, and tutoring roles across university and community settings.
              </p>
            </div>
            <div className="experience-list">
              {portfolio.experience.map((item) => (
                <Reveal key={item.role}>
                  <article className="experience-row">
                    <div className="experience-period">
                      <span>{item.period}</span>
                      <span className="experience-location">{item.location}</span>
                    </div>
                    <div className="experience-main">
                      <h3>{item.role}</h3>
                      <div className="experience-org">
                        {item.affiliations.map((affiliation) => (
                          <span className="experience-affiliation" key={affiliation.name}>
                            <span className={`organization-logo ${affiliation.style}`} aria-hidden="true">
                              <Image
                                className="organization-logo-image"
                                src={affiliation.logo}
                                alt=""
                                fill
                                sizes="40px"
                              />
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

          <section className="section" id="research">
            <div className="section-header">
              <h2>Research</h2>
            </div>
            <Reveal>
              <div className="research-panel">
                <div className="research-side">
                  <div>{portfolio.research.status}</div>
                  <div>{portfolio.research.date}</div>
                  <div>Manuscript {portfolio.research.manuscript}</div>
                </div>
                <div className="research-main">
                  <h3>{portfolio.research.title}</h3>
                  <p>{portfolio.research.details}</p>
                  <div className="research-meta">{portfolio.research.venue}</div>
                </div>
              </div>
            </Reveal>
          </section>

          <section className="section" id="education">
            <div className="section-header">
              <h2>Education and certifications</h2>
            </div>
            <div className="education-grid">
              {portfolio.education.map((item) => (
                <Reveal key={item.institution}>
                  <article className="education-item">
                    <div className="education-period">{item.period}</div>
                    <h3>{item.degree}</h3>
                    <div className="education-school">
                      {item.institution} · {item.location}
                    </div>
                    <p>{item.details}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <Certifications />
            </Reveal>
          </section>

          <section className="contact-section" id="contact">
            <h2>Have something worth building?</h2>
            <p>
              Open to internships, thoughtful collaborations, and conversations about AI, full-stack software, and developer tools.
            </p>
            <div className="contact-actions">
              <MagneticLink className="button-primary" href={`mailto:${portfolio.email}`}>
                Email Mohammed <span aria-hidden="true">→</span>
              </MagneticLink>
              <CopyEmailButton email={portfolio.email} />
            </div>
          </section>

          <footer className="footer">
            <span>{portfolio.name} · {portfolio.location}</span>
            <SocialLinks />
            <span>© 2026</span>
          </footer>
        </div>
      </main>
    </>
  );
}
