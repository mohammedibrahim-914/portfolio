import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { TechFieldScene } from "@/components/TechFieldScene";
import { WorkShowcase } from "@/components/WorkShowcase";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { MagneticLink } from "@/components/MagneticLink";
import { Certifications, SocialLinks, Toolbox } from "@/components/Toolbox";
import { Reveal } from "@/components/Reveal";
import { GenerativePortrait } from "@/components/GenerativePortrait";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main>
        <section className="hero" id="home">
          <TechFieldScene />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <h1>
                Mohammed
                <br />
                Ibrahim
              </h1>
              <p className="hero-summary">
                Computer Engineering student designing full-stack software, workflow engines, and applied AI systems.
              </p>
              <div className="hero-cta-row">
                <MagneticLink className="button-primary" href="#work">
                  Explore work <span aria-hidden="true">→</span>
                </MagneticLink>
              </div>
            </div>
          </div>
        </section>

        <div className="page-shell">
          <section className="section" id="work">
            <div className="section-header">
              <h2>Selected work</h2>
              <p className="section-note">
                Select a build to inspect its architecture, stack, and repository.
              </p>
            </div>
            <Reveal>
              <WorkShowcase />
            </Reveal>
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
                Languages, frameworks, databases, and developer tooling across my projects.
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
              <div className="research-plate">
                <div className="research-side">
                  <div className="research-status">{portfolio.research.status}</div>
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
              Open to internships, collaborations, and conversations about AI, full-stack software, and developer tools.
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
