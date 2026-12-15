import { portfolio } from "@/data/portfolio";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  return (
    <main>
      <div className="page-shell">
        <header className="topbar">
          <a className="wordmark" href="#home" aria-label="Home">MI<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a><a href="#about">About</a><a href="#approach">Approach</a>
          </nav>
          <a className="nav-cta" href="#contact">Let&apos;s talk <Arrow diagonal /></a>
        </header>

        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> {portfolio.role}</div>
            <h1>{portfolio.headline[0]}<br /><span className="highlight">{portfolio.headline[1]}</span></h1>
            <p className="hero-intro">I&apos;m <strong>{portfolio.name}</strong>. {portfolio.intro}</p>
            <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <Arrow /></a><a className="text-link" href="#about">A little about me <Arrow diagonal /></a></div>
            <div className="hero-meta"><span>SELECTED WORK</span><i /><span>EXPERIENCE</span><i /><span>IDEAS</span></div>
          </div>
          <div className="hero-art" aria-label="Illustration of an idea becoming finished work" role="img">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-note note-top"><span className="note-icon">✳</span><span>Idea to<br /><b>impact</b></span></div>
            <div className="art-core"><span className="core-spark">✳</span><span>MAKE<br />IT<br /><b>MATTER</b></span></div>
            <div className="art-node node-ai">GOOD<br /><small>ideas</small></div><div className="art-node node-flow"><span>↘</span><small>real work</small></div>
            <div className="art-note note-bottom"><span className="note-icon">⌘</span><span>Built with<br /><b>intention</b></span></div>
            <span className="art-label label-one">THINK</span><span className="art-label label-two">MAKE</span><span className="art-label label-three">REFINE</span>
            <div className="art-caption">Curiosity, craft<br />and a point of view.</div>
          </div>
          <a className="scroll-cue" href="#work"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work section" id="work">
          <div className="section-heading"><div><div className="eyebrow">SELECTED WORK <span className="heading-rule" /></div><h2>A few things I&apos;ve made.</h2></div><p>A growing collection of projects, collaborations, and ideas. Replace these starter cards with work you&apos;re proud to share.</p></div>
          <div className="project-list">{portfolio.projects.map((project) => (
            <article className={`project-card ${project.tone}`} key={project.number}>
              <div className="project-visual"><div className="visual-grid" /><div className="project-mark">{project.mark}</div><span className="project-number">/{project.number}</span><span className="visual-stamp">{project.status}</span></div>
              <div className="project-info"><div className="project-category">{project.category}</div><h3>{project.name}</h3><p>{project.description}</p><a href={project.href} className="project-link">Add a project link <Arrow diagonal /></a></div>
            </article>
          ))}</div>
          <p className="work-note">Edit the content in <code>src/data/portfolio.ts</code>. Add only real work and outcomes.</p>
        </section>

        <section className="about section" id="about">
          <div className="about-stamp">THINK<br />CLEARLY<br /><span>BUILD<br />KINDLY</span></div>
          <div className="about-copy"><div className="eyebrow">A BIT ABOUT ME <span className="heading-rule" /></div><h2>Good work starts<br /><span>with good questions.</span></h2><p>{portfolio.about[0]}</p><p>{portfolio.about[1]}</p><div className="principles">{portfolio.principles.map((principle, index) => <span key={principle}>{String(index + 1).padStart(2, "0")} / {principle}</span>)}</div></div>
        </section>

        <section className="research section" id="approach">
          <div className="research-copy"><div className="eyebrow">HOW I WORK <span className="heading-rule" /></div><h2>From first thought<br />to finished detail.</h2><p>Every project is different. I like to understand the goal, make a clear first version, and keep refining until the work feels useful and complete.</p><a href="#contact" className="text-link">Have a project in mind? <Arrow diagonal /></a></div>
          <div className="research-visual" aria-label="A three step creative process" role="img"><div className="chain-line" /><div className="chain-step step-a"><span>01</span><b>Understand</b><small>Find the why</small></div><div className="chain-step step-b"><span>02</span><b>Create</b><small>Make a first pass</small></div><div className="chain-step step-c"><span>03</span><b>Refine</b><small>Get the details right</small></div><div className="chain-center">MAKE<br /><span>≋</span></div><div className="chain-tag">A FLEXIBLE PROCESS</div></div>
        </section>

        <section className="contact" id="contact"><div className="contact-spark">✳</div><div className="eyebrow">HAVE SOMETHING IN MIND?</div><h2>Let&apos;s make<br />something <span>matter.</span></h2><p>I&apos;m always glad to hear about interesting projects, collaborations, and good questions.</p><a className="button button-light" href={`mailto:${portfolio.email}`}>Get in touch <Arrow diagonal /></a><div className="contact-placeholder">Replace the email placeholder in <code>src/data/portfolio.ts</code>.</div></section>

        <footer className="footer"><a className="wordmark" href="#home">MI<span>.</span></a><span>Designed with curiosity · Built with care</span><div className="social-links"><a href={portfolio.github} aria-label="GitHub profile">GH</a><a href={portfolio.linkedin} aria-label="LinkedIn profile">IN</a></div><span className="footer-year">© 2026</span></footer>
      </div>
    </main>
  );
}
