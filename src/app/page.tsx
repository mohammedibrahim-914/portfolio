import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { HeroScene } from "@/components/HeroScene";
import { MagneticLink } from "@/components/MagneticLink";
import { Certifications, SocialLinks, Toolbox } from "@/components/Toolbox";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { Reveal } from "@/components/Reveal";
import { AmbientScene } from "@/components/AmbientScene";
import { ProjectsScene } from "@/components/ProjectsScene";
import { GenerativePortrait } from "@/components/GenerativePortrait";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  return (
    <>
    <AmbientScene />
    <main>
      <div className="page-shell">
        <header className="topbar">
          <a className="wordmark" href="#home" aria-label="Mohammed Ibrahim, home">MOHAMMED IBRAHIM</a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#education">Education</a>
          </nav>
          <MagneticLink className="nav-cta" href="#contact">Contact <Arrow diagonal /></MagneticLink>
        </header>

        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> {portfolio.role}</div>
            <h1>{portfolio.headline[0]}<br /><span className="highlight">{portfolio.headline[1]}</span></h1>
            <p className="hero-intro">{portfolio.intro}</p>
            <div className="hero-actions"><MagneticLink className="button button-dark" href="#work">Explore my work <Arrow /></MagneticLink><a className="text-link" href="#about">About me <Arrow diagonal /></a></div>
            <div className="hero-meta"><span>{portfolio.location.toUpperCase()}</span><i /><span>EXPECTED GRADUATION · 2028</span></div>
          </div>
          <HeroScene />
          <a className="scroll-cue" href="#work"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work section" id="work">
          <div className="section-heading"><div><div className="eyebrow">SELECTED WORK <span className="heading-rule" /></div><h2>Products, systems, and ideas.</h2></div><p>Projects exploring AI, creator tools, workflow automation, and ways to make complex technology easier to understand.</p></div>
          <ProjectsScene><div className="project-list">{portfolio.projects.map((project) => (
            <Reveal key={project.number}>
              <article className={`project-card ${project.tone}`}>
                <div className="project-visual"><div className="visual-grid" /><ProjectArtwork name={project.name} /><span className="project-number">/{project.number}</span><span className="visual-stamp">{project.status}</span></div>
                <div className="project-info"><div className="project-category">{project.category}</div><h3>{project.name}</h3>{project.period && <div className="project-byline">{project.period}<span> · </span>{project.credits}</div>}<p>{project.description}</p><a href={project.href} className="project-link" target="_blank" rel="noreferrer">View project <Arrow diagonal /></a></div>
              </article>
            </Reveal>
          ))}</div></ProjectsScene>
        </section>

        <section className="toolbox section" id="tools">
          <div className="section-heading"><div><div className="eyebrow">TOOLS & TECHNOLOGIES <span className="heading-rule" /></div><h2>A practical toolkit.</h2></div><p>Languages, frameworks, databases, and development tools I use across my projects.</p></div>
          <Reveal><Toolbox /></Reveal>
        </section>

        <section className="about section" id="about">
          <GenerativePortrait />
          <div className="about-copy"><div className="eyebrow">ABOUT MOHAMMED <span className="heading-rule" /></div><h2>Curious by nature.<br /><span>Builder by practice.</span></h2>{portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="principles">{portfolio.principles.map((principle, index) => <span key={principle}>{String(index + 1).padStart(2, "0")} / {principle}</span>)}</div></div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-heading"><div><div className="eyebrow">EXPERIENCE & LEADERSHIP <span className="heading-rule" /></div><h2>Learning by doing.</h2></div><p>Technical, communication, coordination, and tutoring roles across university and community settings.</p></div>
          <div className="experience-grid">{portfolio.experience.map((item, index) => (
            <Reveal key={item.role}>
              <article className="experience-card">
                <div className="experience-top"><span className="experience-index">{String(index + 1).padStart(2, "0")}</span><span className="experience-period">{item.period}</span></div>
                <h3>{item.role}</h3>
                <div className="experience-org">
                  {item.affiliations.map((affiliation) => (
                    <span className="experience-affiliation" key={affiliation.name}>
                      <span className={`organization-logo ${affiliation.style}`} aria-hidden="true">
                        {affiliation.logo ? <Image className="organization-logo-image" src={affiliation.logo} alt="" fill sizes="56px" /> : affiliation.mark}
                      </span>
                      <span>{affiliation.name}</span>
                    </span>
                  ))}
                </div>
                <p>{item.details}</p><div className="experience-location">{item.location}</div>
              </article>
            </Reveal>
          ))}</div>
        </section>

        <section className="research section" id="research">
          <div className="research-heading"><div className="eyebrow">RESEARCH <span className="heading-rule" /></div><Reveal><div className="research-card"><div className="research-status"><span className="status-dot" /> {portfolio.research.status}</div><h2>{portfolio.research.title}</h2><p>{portfolio.research.details}</p><div className="research-meta"><span>{portfolio.research.venue}</span><span>{portfolio.research.date}</span><span>MANUSCRIPT {portfolio.research.manuscript}</span></div></div></Reveal></div>
        </section>

        <section className="education section" id="education">
          <div className="section-heading"><div><div className="eyebrow">EDUCATION <span className="heading-rule" /></div><h2>Building the foundations.</h2></div><p>Computer Engineering studies supported by coursework in AI, data, security, and software design.</p></div>
          <div className="education-grid">{portfolio.education.map((item) => (
            <Reveal key={item.institution}><article className="education-card"><div className="education-period">{item.period}</div><h3>{item.degree}</h3><div className="education-school">{item.institution} <span>·</span> {item.location}</div><p>{item.details}</p></article></Reveal>
          ))}</div>
          <div className="certifications"><div className="eyebrow">CERTIFICATIONS</div><Reveal><Certifications /></Reveal></div>
        </section>

        <section className="contact" id="contact"><div className="contact-spark">✳</div><div className="eyebrow">START A CONVERSATION</div><h2>Have a project<br />in mind? <span>Let&apos;s talk.</span></h2><p>I&apos;m open to thoughtful collaborations, product ideas, and conversations about AI and software. If you have something worth building, I&apos;d be glad to hear about it.</p><MagneticLink className="button button-light" href={`mailto:${portfolio.email}`}>Email Mohammed <Arrow diagonal /></MagneticLink></section>

        <footer className="footer"><a className="wordmark" href="#home">MOHAMMED IBRAHIM</a><span>{portfolio.location} · Designed with curiosity</span><SocialLinks /><span className="footer-year">© 2026</span></footer>
      </div>
    </main>
    </>
  );
}
