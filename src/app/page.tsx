import { portfolio } from "@/data/portfolio";
import { HeroScene } from "@/components/HeroScene";
import { MagneticLink } from "@/components/MagneticLink";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const initials = portfolio.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  return (
    <main>
      <div className="page-shell">
        <header className="topbar">
          <a className="wordmark" href="#home" aria-label="Home">{initials}<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a><a href="#about">About</a><a href="#approach">Approach</a>
          </nav>
          <MagneticLink className="nav-cta" href="#contact">Let&apos;s talk <Arrow diagonal /></MagneticLink>
        </header>

        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> {portfolio.role}</div>
            <h1>{portfolio.headline[0]}<br /><span className="highlight">{portfolio.headline[1]}</span></h1>
            <p className="hero-intro">I&apos;m <strong>{portfolio.name}</strong>. {portfolio.intro}</p>
            <div className="hero-actions"><MagneticLink className="button button-dark" href="#work">Explore my work <Arrow /></MagneticLink><a className="text-link" href="#about">A little about me <Arrow diagonal /></a></div>
            <div className="hero-meta"><span>AI PRODUCTS</span><i /><span>WORKFLOW SYSTEMS</span><i /><span>BLOCKCHAIN</span></div>
          </div>
          <HeroScene />
          <a className="scroll-cue" href="#work"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work section" id="work">
          <div className="section-heading"><div><div className="eyebrow">SELECTED WORK <span className="heading-rule" /></div><h2>A few things I&apos;ve made.</h2></div><p>A selection of projects across AI products, creator tools, blockchain, and workflow automation.</p></div>
          <div className="project-list">{portfolio.projects.map((project) => (
            <article className={`project-card ${project.tone}`} key={project.number}>
              <div className="project-visual"><div className="visual-grid" /><div className="project-mark">{project.mark}</div><span className="project-number">/{project.number}</span><span className="visual-stamp">{project.status}</span></div>
              <div className="project-info"><div className="project-category">{project.category}</div><h3>{project.name}</h3><div className="project-byline">{project.period} <span>·</span> {project.credits}</div><p>{project.description}</p><a href={project.href} className="project-link" target="_blank" rel="noreferrer">View project <Arrow diagonal /></a></div>
            </article>
          ))}</div>
          <p className="work-note">Project summaries link to public repositories for implementation details.</p>
        </section>

        <section className="about section" id="about">
          <div className="about-stamp">THINK<br />CLEARLY<br /><span>BUILD<br />KINDLY</span></div>
          <div className="about-copy"><div className="eyebrow">A BIT ABOUT ME <span className="heading-rule" /></div><h2>Good work starts<br /><span>with good questions.</span></h2><p>{portfolio.about[0]}</p><p>{portfolio.about[1]}</p><div className="principles">{portfolio.principles.map((principle, index) => <span key={principle}>{String(index + 1).padStart(2, "0")} / {principle}</span>)}</div></div>
        </section>

        <section className="research section" id="approach">
          <div className="research-copy"><div className="eyebrow">HOW I WORK <span className="heading-rule" /></div><h2>From first thought<br />to finished detail.</h2><p>Every project is different. I like to understand the goal, make a clear first version, and keep refining until the work feels useful and complete.</p><a href="#contact" className="text-link">Have a project in mind? <Arrow diagonal /></a></div>
          <div className="research-visual" aria-label="A three step creative process" role="img"><div className="chain-line" /><div className="chain-step step-a"><span>01</span><b>Understand</b><small>Find the why</small></div><div className="chain-step step-b"><span>02</span><b>Create</b><small>Make a first pass</small></div><div className="chain-step step-c"><span>03</span><b>Refine</b><small>Get the details right</small></div><div className="chain-center">MAKE<br /><span>≋</span></div><div className="chain-tag">A FLEXIBLE PROCESS</div></div>
        </section>

        <section className="contact" id="contact"><div className="contact-spark">✳</div><div className="eyebrow">HAVE SOMETHING IN MIND?</div><h2>Let&apos;s make<br />something <span>matter.</span></h2><p>I&apos;m always glad to hear about interesting projects, collaborations, and good questions.</p><MagneticLink className="button button-light" href={`mailto:${portfolio.email}`}>Get in touch <Arrow diagonal /></MagneticLink></section>

        <footer className="footer"><a className="wordmark" href="#home">{initials}<span>.</span></a><span>Designed with curiosity · Built with care</span><div className="social-links"><a href={portfolio.github} aria-label="GitHub profile" target="_blank" rel="noreferrer">GH</a><a href={portfolio.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer">IN</a><a href={portfolio.instagram} aria-label="Instagram profile" target="_blank" rel="noreferrer">IG</a></div><span className="footer-year">© 2026</span></footer>
      </div>
    </main>
  );
}
