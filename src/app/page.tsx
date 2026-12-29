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

function SectionHeading({
  number,
  label,
  title,
  note,
}: {
  number: string;
  label: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="section-header">
      <div className="section-heading-copy">
        <div className="section-eyebrow"><span>{number}</span><i />{label}</div>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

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
              <div className="hero-facts" aria-label="Profile details">
                <div><span>Based in</span><strong>{portfolio.location}</strong></div>
                <div><span>Studying at</span><strong>{portfolio.education[0].institution}</strong></div>
                <div><span>Graduating</span><strong>November 2028</strong></div>
              </div>
            </div>
          </div>
        </section>

        <div className="page-shell">
          <section className="section" id="work">
            <SectionHeading number="01" label="Selected work" title="Projects with a purpose" note="Choose a build to explore its approach, technology, and repository." />
            <Reveal>
              <WorkShowcase />
            </Reveal>
          </section>

          <section className="section" id="about">
            <div className="about-grid">
              <GenerativePortrait />
              <div className="about-copy">
                <div className="section-eyebrow"><span>02</span><i />About Mohammed</div>
                <h2>Curious by nature.<br />Builder by practice.</h2>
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
            <SectionHeading number="03" label="Tools and technologies" title="A practical toolkit" note="Languages, frameworks, databases, and developer tools I use across my projects." />
            <Reveal>
              <Toolbox />
            </Reveal>
          </section>

          <section className="section" id="experience">
            <SectionHeading number="04" label="Experience and leadership" title="Learning by doing" note="Technical leadership, campus coordination, and tutoring across university and community settings." />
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
            <SectionHeading number="05" label="Research" title="Trust in the supply chain" />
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
            <SectionHeading number="06" label="Education" title="Building the foundations" />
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
