import { TechIcon } from "./icons";

const items = [
  "React.js", "Node.js", "PostgreSQL", "Python", "Flutter", "Angular", "TypeScript", "Power Apps",
  "n8n", "Figma", "Qlik Sense", "MySQL", "Git", "Azure DevOps", "AWS", "Claude AI", "Ollama",
];

/** Technology band between the hero and the work. The second copy is hidden from assistive tech. */
export default function TechTicker() {
  return (
    <div className="ticker" role="group" aria-label="Technologies I work with">
      <ul className="ticker-track">
        {items.map((n) => <li key={n}><TechIcon name={n} size={20} />{n}</li>)}
        {items.map((n) => <li key={`${n}-2`} aria-hidden="true"><TechIcon name={n} size={20} />{n}</li>)}
      </ul>
    </div>
  );
}
