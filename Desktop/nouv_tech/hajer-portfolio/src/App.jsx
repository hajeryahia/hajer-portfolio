import React from 'react';

const projects = [
  {
    number: '01',
    name: 'Travel Destinations',
    type: 'TRAVEL · DISCOVERY',
    description: 'A little corner of the internet for discovering places worth adding to your next adventure.',
    tags: ['React', 'Web design'],
    kind: 'travel',
    live: 'https://travel-destinations-green.vercel.app/', // Add your Travel Destinations Vercel URL here
    
  },
  {
    number: '02',
    name: 'My Store',
    type: 'E-COMMERCE · WEB APP',
    description: 'A storefront experience designed to make browsing products feel simple and enjoyable.',
    tags: ['React', 'E-commerce'],
    kind: 'store',
    live: 'https://my-store-kohl-zeta.vercel.app/',
    
  },
  {
    number: '03',
    name: 'FIFA App',
    type: 'FOOTBALL · WEB APP',
    description: 'A football-focused application bringing the excitement of the game into a digital experience.',
    tags: ['Web development', 'UI'],
    kind: 'football',
    live: 'https://fifa-app-sigma.vercel.app/', 
    
  }
];

function Flower({ className = '' }) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
    {Array.from({length: 6}, (_, i) => <ellipse key={i} cx="50" cy="25" rx="13" ry="23" transform={`rotate(${i * 60} 50 50)`} fill="currentColor" />)}
    <circle cx="50" cy="50" r="10" fill="#f5c96c" />
  </svg>;
}

function ProjectArt({ kind }) {
  if (kind === 'travel') return <div className="art art-travel">
    <span className="sun"></span><span className="hill hill-one"></span><span className="hill hill-two"></span>
    <span className="tiny-label">somewhere, someday</span><span className="postcard-stamp">✳</span>
  </div>;
  if (kind === 'store') return <div className="art art-store">
    <div className="bag"><span className="bag-handle"></span><span className="bag-face">good<br/>things.</span></div>
    <span className="sparkle sparkle-a">✳</span><span className="sparkle sparkle-b">✦</span>
    <span className="tiny-label">THE LITTLE SHOP</span>
  </div>;
  return <div className="art art-football">
    <div className="ball"><span>✳</span></div><span className="orbit orbit-one"></span><span className="orbit orbit-two"></span>
    <span className="tiny-label">GAME ON!</span>
  </div>;
}

function App() {
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Hajer Yahia home"><span className="brand-mark">h.</span><span>HAJER YAHIA</span></a>
      <nav>
        <a href="#about">About</a><a href="#work">Selected work</a><a href="#contact">Say hello</a>
      </nav>
      <a className="availability" href="mailto:yahia.hajer21@gmail.com"><span></span> Open to opportunities</a>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> SOFTWARE ENGINEERING STUDENT <span className="spark">✳</span></div>
          <h1>Hi, I'm Hajer.<br/><em>I make</em> things<br/>for the <span className="underlined">web.</span></h1>
          <p className="hero-intro">Curious mind, thoughtful code, and a soft spot for turning ideas into useful digital experiences.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <span>↗</span></a>
            <a className="text-link" href="#about">A little about me <span>↓</span></a>
          </div>
        </div>
        <div className="hero-art-wrap">
          <div className="hero-note note-top">a work in progress <span>♡</span></div>
          <div className="hero-art">
            <div className="blob blob-back"></div><div className="blob blob-front"></div>
            <div className="art-sun"></div>
            <Flower className="flower flower-one"/><Flower className="flower flower-two"/>
            <div className="orbit-doodle"></div>
            <div className="hero-art-caption">IDEAS GROW HERE</div>
          </div>
          <div className="hero-note note-bottom">made with curiosity <span>✳</span></div>
        </div>
        <div className="hero-index"><span>01</span> / 04</div>
      </section>

      <div className="ticker" aria-label="Areas of interest">
        <div className="ticker-track"><span>BUILD WITH PURPOSE</span><b>✳</b><span>LEARN EVERY DAY</span><b>✳</b><span>MAKE IT MATTER</span><b>✳</b><span>BUILD WITH PURPOSE</span><b>✳</b><span>LEARN EVERY DAY</span><b>✳</b></div>
      </div>

      <section className="about section" id="about">
        <div className="section-kicker"><span>01 / A LITTLE INTRO</span><span className="kicker-doodle">✳</span></div>
        <div className="about-grid">
          <h2>Part logic,<br/><em>part</em> imagination.</h2>
          <div className="about-copy">
            <p className="lead">I'm Hajer, a Software Engineering Student who enjoys exploring how thoughtful design and technology can come together.</p>
            <p>I like learning by building: experimenting with ideas, solving problems, and creating digital experiences that feel clear, useful, and human.</p>
            <a href="https://github.com/hajeryahia" target="_blank" rel="noreferrer" className="underlined-link">A peek at my GitHub <span>↗</span></a>
          </div>
        </div>
        <div className="skills-strip">
          <span className="skills-label">THINGS I'M EXPLORING</span>
          <div className="skill-pills"><span>Web development</span><span>Python</span><span>Artificial intelligence</span><span>UI & UX</span><span>Problem solving</span></div>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="section-kicker"><span>02 / SELECTED WORK</span><span>THINGS I'VE BEEN MAKING ↘</span></div>
        <div className="work-heading"><h2>A few projects,<br/><em>a lot of learning.</em></h2><p>Small steps, real builds, and ideas brought to life. Take a look around.</p></div>
        <div className="project-list">
          {projects.map((project) => <article className={`project project-${project.kind}`} key={project.number}>
            <a className="project-visual" href={project.live || project.source || '#contact'} target={project.live || project.source ? '_blank' : undefined} rel="noreferrer" aria-label={`Open ${project.name}`}>
              <ProjectArt kind={project.kind}/>
              <span className="visual-arrow">↗</span>
            </a>
            <div className="project-info">
              <div className="project-meta"><span>{project.number} — {project.type}</span><span className="project-note">{project.note}</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-bottom">
                <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-links">
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live website ↗</a>}
                  {project.source && <a href={project.source} target="_blank" rel="noreferrer">Source code ↗</a>}
                  {!project.live && !project.source && <a href="mailto:yahia.hajer21@gmail.com?subject=Project%20enquiry">Ask me about it ↗</a>}
                </div>
              </div>
            </div>
          </article>)}
        </div>
        <p className="small-note">More details and project links will be added as each project gets its final showcase.</p>
      </section>

      <section className="contact section" id="contact">
        <div className="section-kicker"><span>03 / LET'S CONNECT</span><span className="kicker-doodle">♡</span></div>
        <div className="contact-layout">
          <div><h2>Have a good<br/><em>idea?</em> Let's talk.</h2><p className="contact-intro">I'm always happy to connect, exchange ideas, and hear about interesting opportunities.</p></div>
          <div className="contact-card">
            <span className="contact-label">THE BEST WAY TO REACH ME</span>
            <a href="mailto:yahia.hajer21@gmail.com">yahia.hajer21@gmail.com <span>↗</span></a>
            <a href="tel:+21624877884">+216 24 877 884 <span>↗</span></a>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/hajer-yahia" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/hajeryahia" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </div>
        <div className="contact-flower"><Flower/></div>
      </section>
    </main>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">h.</span><span>HAJER YAHIA</span></a><span>DESIGNED WITH A LITTLE EXTRA CARE · 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}

export default App;