import { Link } from 'react-router-dom';
import './Home.css';
import portrait from './assets/profilepic.jpg';
import { usePortfolio } from './context/usePortfolio';

export default function Home() {
  const { content, language } = usePortfolio();
  const { home, profile, projects, strengths } = content;

  return (
    <div id="home">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="hero-greeting">{profile.name} · {profile.title}</p>
          <h1>{profile.tagline}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="cta-links">
            <Link className="options primary-action" to="/app/work">{home.ctaWork}</Link>
            <Link className="options" to="/app/contact">{home.ctaContact}</Link>
            <a className="options" href={profile.cvPath} download>{home.ctaCv}</a>
          </div>
        </div>
        <img className="hero-portrait" src={portrait} alt={profile.name} width="320" height="320" />
      </section>

      <section className="home-section">
        <h2>{home.selectedEyebrow}</h2>
        <div className="project-preview-grid">
          {projects.slice(0, 3).map((project) => (
            <article key={project.id} className="glass-card">
              <p className="project-source">{project.period}</p>
              <h3><Link to={`/app/work#${project.id}`}>{project.name}</Link></h3>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2>{home.strengthsEyebrow}</h2>
        <div className="strength-grid">
          {strengths.map(({ title, description }) => (
            <article key={title} className="glass-card">
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <Link className="text-link" to="/app/about/experience">
          {language === 'de' ? 'Berufserfahrung ansehen' : 'View professional experience'} →
        </Link>
      </section>
    </div>
  );
}
