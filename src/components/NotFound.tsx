import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/hooks";

export default function NotFound() {
  useDocumentMeta("Page not found · Seranjivi K");
  return (
    <section className="wrap" style={{ paddingBlock: "9rem 6rem" }}>
      <p className="mono muted">Error 404</p>
      <h1 className="display" style={{ fontSize: "var(--step-4)", margin: "1rem 0 1.5rem" }}>This page does not exist.</h1>
      <Link to="/" className="btn">Back to the portfolio</Link>
    </section>
  );
}
