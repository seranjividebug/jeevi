import { site } from "../data/site";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="foot" data-tone="dark">
      <div className="wrap foot-in">
        <p className="display foot-big">Seranjivi K</p>
        <ul className="foot-links">
          <li><a href={`mailto:${site.email}`} className="link">{site.email}</a></li>
          <li><a href={`tel:${site.phoneHref}`} className="link">{site.phone}</a></li>
          <li><a href={site.linkedin} className="link" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={site.resume} download className="link">Resume (PDF)</a></li>
        </ul>
        <p className="mono muted">© {new Date().getFullYear()} {site.name}. {site.location}. Visuals in the case studies are conceptual.</p>
      </div>
    </footer>
  );
}
