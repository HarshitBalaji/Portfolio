// Layout shell used by all inner pages under /app.
import Navbar from '../components/Navbar';
import { useEffect } from "react";
import { usePortfolio } from "../context/usePortfolio";
import { Outlet, useLocation } from "react-router-dom";

function Display() {
  const { pathname, hash } = useLocation();
  const { content, language } = usePortfolio();
  const title = content.pageTitles[pathname];

  useEffect(() => {
    document.title = title ? `${title} | ${content.profile.name}` : `${content.profile.name} | ${content.profile.title}`;
  }, [title, content.profile]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{language === "de" ? "Zum Inhalt" : "Skip to content"}</a>
      <header className="site-header">
        <Navbar />
      </header>
      {/* Outlet renders the active nested page below the shared header. */}
      <main id="main-content" className="site-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}

export default Display
