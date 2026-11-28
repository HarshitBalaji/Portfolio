// Landing page for the portfolio.
import { createElement, useEffect, useRef } from 'react';
import './Home.css';
import './styles/CV_stylesheet.css';
import './styles/scroll-portfolio.css';
import Logo from './assets/logo.png';
import { usePortfolio } from './context/usePortfolio';

const sections = [
  { id: 'profile', path: '/app/about', Page: CVIntro },
  { id: 'projects', path: '/app/work', Page: Projects },
  { id: 'experience', path: '/app/about/experience', Page: Experience },
  { id: 'skills', path: '/app/about/skills', Page: Skills },
  { id: 'research', path: '/app/about/research', Page: Research },
  { id: 'education', path: '/app/about/education', Page: Education },
  { id: 'contact', path: '/app/contact', Page: Contact },
];

function Home() {
  const { content, language, toggleLanguage } = usePortfolio();
  const { highlightStats, home, profile, strengths, pageTitles } = content;
  const german = language === 'de';
  const stream = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const targets = stream.current.querySelectorAll('.scroll-chapter, .home-section');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.reveal = 'visible';
        observer.unobserve(entry.target);
      }
    });

    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) continue;
      target.dataset.reveal = 'pending';
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) delete target.dataset.reveal;
    };
  }, []);

  return (
    <div id="home" className="scroll-portfolio" ref={stream}>
      <section className="hero-panel" id="top">
        <div className="home-logo">
          <img src={Logo} alt="" height="63" />
          <button className="language-toggle" type="button" onClick={toggleLanguage}
            aria-label={german ? 'Switch to English' : 'Auf Deutsch wechseln'}>
            {content.language.short}
          </button>
        </div>
        <p className="hero-greeting">{home.greeting}</p>
        <h1 id="Name">{profile.name}</h1>
        <p id="tagline">{profile.tagline}</p>
        <div className="CTA">
          <div className="cta-links">
            <a className="options options-primary" href="#overview">
              {german ? 'Portfolio entdecken' : 'Explore portfolio'} <span aria-hidden="true">↓</span>
            </a>
            <a className="options" href="#contact">{home.ctaContact}</a>
            <a className="options options-quiet" href={profile.cvPath} download>{home.ctaCv}</a>
          </div>
        </div>
      </section>

      <nav id="overview" className="scroll-index" aria-label={german ? 'Portfolio-Abschnitte' : 'Portfolio sections'}>
        {sections.map(({ id, path }) => (
          <a key={id} href={`#${id}`}>{pageTitles[path]}</a>
        ))}
      </nav>

      {/* Short summary section for first-time visitors. */}
      <section className="home-section quick-intro">
        <div className="section-header">
          <span className="eyebrow">{home.glanceEyebrow}</span>
          <h2>{home.glanceTitle}</h2>
        </div>
        <p className="section-copy">{profile.intro}</p>
        <div className="stats-grid">
          {highlightStats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>

      {/* Strength cards explain the main themes of the portfolio. */}
      <section className="home-section strengths-section">
        <div className="section-header">
          <span className="eyebrow">{home.strengthsEyebrow}</span>
          <h2>{home.strengthsTitle}</h2>
        </div>
        <div className="strength-grid">
          {strengths.map((strength) => (
            <article key={strength.title} className="glass-card">
              <h3>{strength.title}</h3>
              <p>{strength.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Home page project preview reuses the first three project records. */}
      <section className="home-section featured-projects">
        <div className="section-header">
          <span className="eyebrow">{home.selectedEyebrow}</span>
          <h2>{home.selectedTitle}</h2>
        </div>
        <div className="project-preview-grid">
          {projects.slice(0, 3).map((project) => (
            <article key={project.name} className="project-preview-card">
              <span className="project-period">{project.period}</span>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
