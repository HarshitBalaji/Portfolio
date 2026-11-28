import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';
import { usePortfolio } from '../context/usePortfolio';

export default function Navbar() {
  const { content, language, toggleLanguage } = usePortfolio();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const german = language === 'de';

  return (
    <div className="navbar" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current.focus();
      }
    }}>
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <img className="logoButton" src={logo} alt="" width="40" height="40" />
        <span className="page-title">{content.profile.name}</span>
      </Link>
      <div className="nav-actions">
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="site-nav"
          aria-expanded={open} aria-label={german ? 'Menü' : 'Menu'}
          onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="site-nav" aria-label={german ? 'Hauptnavigation' : 'Main navigation'}
          className={`nav-links ${open ? 'is-open' : ''}`}>
          {content.navItems.map(({ path, label }) => (
            <NavLink key={path} to={path} end={path === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="language-toggle" onClick={toggleLanguage}
          aria-label={german ? 'Switch to English' : 'Auf Deutsch wechseln'}>
          {content.language.short}
        </button>
      </div>
    </div>
  );
}
