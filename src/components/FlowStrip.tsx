import { TechIcon } from "./icons";

const steps = [
  { icon: "React.js", title: "Application", tech: "React · Angular · Flutter" },
  { icon: "Node.js", title: "API", tech: "Node.js · REST" },
  { icon: "PostgreSQL", title: "Database", tech: "PostgreSQL · MySQL" },
];

/** Animated application → API → database flow. Decorative; the text states the same thing. */
export default function FlowStrip() {
  return (
    <ol className="flow" aria-label="Typical flow: application, then API, then database">
      {steps.map((s, i) => (
        <li key={s.title} className="flow-step">
          <span className="flow-card">
            <TechIcon name={s.icon} size={26} />
            <strong>{s.title}</strong>
            <span className="mono">{s.tech}</span>
          </span>
          {i < steps.length - 1 && (
            <span className="flow-link" aria-hidden="true">
              <i style={{ animationDelay: `${i * 0.9}s` }} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
