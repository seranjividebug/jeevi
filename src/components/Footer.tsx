import { Link } from "react-router-dom";
import { sections, site } from "../data/site";
import "./Footer.css";

/** Three columns: who, where to go, how to reach me. */
export default function Footer() {
  return (
    <footer className="foot" data-tone="dark">
      <div className="wrap foot-in">
        <div className="foot-grid">
          <div className="foot-col foot-brand">
            <p className="foot-name display">{site.displayName}</p>
            <p className="foot-role">{site.title}</p>
            <p className="foot-tag">{site.tagline}</p>
          </div>
          <nav className="foot-col foot-nav" aria-label="Footer sections">
            <h2 className="foot-h">Explore</h2>
            <ul>
              {sections.map((s) => <li key={s.id}><Link to={`/#${s.id}`} className="link">{s.label}</Link></li>)}
            </ul>
          </nav>
          <div className="foot-col">
            <h2 className="foot-h">Contact</h2>
            <ul>
              <li><a href={`mailto:${site.email}`} className="link">{site.email}</a></li>
              <li><a href={`tel:${site.phoneHref}`} className="link">{site.phone}</a></li>
              <li><a href={site.linkedin} className="link" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={site.resume} download className="link">Resume (PDF)</a></li>
            </ul>
          </div>
        </div>
        <p className="foot-bottom mono">© {new Date().getFullYear()} {site.name}. {site.location}. Visuals in the case studies are conceptual.</p>
      </div>
    </footer>
  );
}
