import type { MockKind } from "../data/types";

// Small illustrative previews for the project cards. They sketch how each product works.
// They are not screenshots and carry no client data.

const bars = [38, 62, 48, 84, 70, 100];

function Apps() {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect className="bx" x={14 + i * 44} y={18} width="34" height="30" rx="3" />
          <rect className="mt" x={20 + i * 44} y={26} width="22" height="3" />
          <rect className="mt" x={20 + i * 44} y={34} width="14" height="3" />
          <path className="ln dash" d={`M${31 + i * 44} 48 V70 H120`} />
        </g>
      ))}
      <rect className="bx on" x="78" y="70" width="84" height="26" rx="3" />
      <text x="120" y="87" textAnchor="middle" className="tx on">RBAC + audit trail</text>
      <path className="ln" d="M120 96 V116" />
      <rect className="bx" x="86" y="116" width="68" height="22" rx="3" />
      <text x="120" y="131" textAnchor="middle" className="tx">REST APIs</text>
    </>
  );
}

function Form() {
  return (
    <>
      <rect className="bx" x="16" y="12" width="150" height="126" rx="3" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="mt" x="28" y={26 + i * 34} width="40" height="4" />
          <rect className="bx" x="28" y={34 + i * 34} width="126" height="18" rx="2" />
        </g>
      ))}
      <path className="ln sg-s" d="M138 85 l5 5 l9 -10" />
      <rect className="bx" x="184" y="22" width="44" height="22" rx="3" />
      <text x="206" y="37" textAnchor="middle" className="tx">Rules</text>
      <rect className="bx" x="184" y="56" width="44" height="22" rx="3" />
      <text x="206" y="71" textAnchor="middle" className="tx">Roles</text>
      <rect className="bx on" x="184" y="90" width="44" height="22" rx="3" />
      <text x="206" y="105" textAnchor="middle" className="tx on">Case</text>
      <path className="ln dash" d="M166 75 H184 M166 33 H175 V67 H184 M166 33 H175 V101 H184" />
    </>
  );
}

function Stats() {
  return (
    <>
      <rect className="bx" x="16" y="12" width="64" height="126" rx="8" />
      <rect className="mt" x="26" y="24" width="30" height="4" />
      <rect className="sg" x="26" y="36" width="44" height="12" rx="2" />
      {bars.map((h, i) => <rect key={i} className={i === 5 ? "sg" : "ink"} x={26 + i * 8.6} y={128 - h * 0.6} width="5.6" height={h * 0.6} />)}
      <rect className="bx" x="96" y="12" width="132" height="60" rx="3" />
      {bars.map((h, i) => <rect key={i} className={i % 2 ? "sg" : "ink"} x={108 + i * 20} y={62 - h * 0.42} width="12" height={h * 0.42} />)}
      <rect className="bx" x="96" y="82" width="132" height="56" rx="3" />
      <path className="ln sg-s" d="M106 124 L132 108 L156 116 L184 96 L218 100" />
      <path className="ln dash" d="M106 112 H218" />
    </>
  );
}

function Crm() {
  return (
    <>
      {["Lead", "Qualified", "Won"].map((t, c) => (
        <g key={t}>
          <rect className="bx" x={14 + c * 74} y="12" width="68" height="126" rx="3" />
          <text x={22 + c * 74} y="28" className="tx">{t}</text>
          {Array.from({ length: 3 - c }).map((_, r) => (
            <g key={r}>
              <rect className={c === 2 && r === 0 ? "bx on" : "bx"} x={20 + c * 74} y={36 + r * 32} width="56" height="26" rx="2" />
              <rect className="mt" x={26 + c * 74} y={43 + r * 32} width="34" height="3" />
              <rect className="mt" x={26 + c * 74} y={51 + r * 32} width="22" height="3" />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

function Chat() {
  return (
    <>
      <rect className="bx" x="16" y="12" width="132" height="30" rx="8" />
      <rect className="mt" x="28" y="23" width="90" height="4" />
      <rect className="mt" x="28" y="31" width="56" height="4" />
      <rect className="bx on" x="92" y="52" width="132" height="30" rx="8" />
      <rect className="mt inv" x="104" y="63" width="96" height="4" />
      <rect className="mt inv" x="104" y="71" width="60" height="4" />
      <rect className="bx" x="16" y="92" width="150" height="30" rx="8" />
      <rect className="mt" x="28" y="103" width="104" height="4" />
      <rect className="mt" x="28" y="111" width="70" height="4" />
      <circle className="sg" cx="198" cy="107" r="9" />
      <path className="ln inv-s" d="M193 107 l4 4 l7 -8" />
    </>
  );
}

function Pipeline() {
  const labels = ["Input", "Flow", "Check", "Report"];
  return (
    <>
      {labels.map((t, i) => (
        <g key={t}>
          <rect className={i === 2 ? "bx on" : "bx"} x={12 + i * 56} y="52" width="46" height="46" rx="3" />
          <text x={35 + i * 56} y="79" textAnchor="middle" className={i === 2 ? "tx on" : "tx"}>{t}</text>
          {i < 3 && <path className="ln dash" d={`M${58 + i * 56} 75 H${68 + i * 56}`} />}
        </g>
      ))}
      <rect className="mt" x="12" y="112" width="216" height="4" />
      <rect className="sg" x="12" y="112" width="140" height="4" />
      <rect className="mt" x="12" y="30" width="80" height="4" />
    </>
  );
}

function Decision() {
  return (
    <>
      <rect className="bx" x="16" y="55" width="52" height="40" rx="3" />
      <text x="42" y="79" textAnchor="middle" className="tx">Request</text>
      <path className="ln" d="M68 75 H92" />
      <rect className="bx on" x="92" y="50" width="56" height="50" rx="3" />
      <text x="120" y="72" textAnchor="middle" className="tx on">LLM</text>
      <text x="120" y="86" textAnchor="middle" className="tx on">review</text>
      <path className="ln" d="M148 62 L176 36 M148 88 L176 114" />
      <rect className="bx" x="176" y="22" width="52" height="28" rx="3" />
      <text x="202" y="40" textAnchor="middle" className="tx">Approve</text>
      <rect className="bx" x="176" y="100" width="52" height="28" rx="3" />
      <text x="202" y="118" textAnchor="middle" className="tx">Person</text>
    </>
  );
}

function Analytics() {
  return (
    <>
      <rect className="bx" x="16" y="12" width="90" height="126" rx="3" />
      <circle className="ln" cx="61" cy="70" r="30" />
      <path className="ln sg-s thick" d="M61 40 A30 30 0 1 1 33 82" />
      <text x="61" y="74" textAnchor="middle" className="tx">64%</text>
      <rect className="bx" x="118" y="12" width="110" height="126" rx="3" />
      {[70, 46, 88, 58, 30].map((w, i) => <rect key={i} className={i === 2 ? "sg" : "ink"} x="128" y={26 + i * 22} width={w} height="10" />)}
    </>
  );
}

function Index() {
  return (
    <>
      <rect className="bx" x="16" y="12" width="212" height="126" rx="3" />
      <path className="ln dash" d="M28 50 H216 M28 80 H216 M28 110 H216" />
      <path className="ln" d="M28 108 L66 96 L104 102 L142 74 L180 60 L216 42" />
      <path className="ln sg-s" d="M28 118 L66 112 L104 98 L142 94 L180 82 L216 70" />
      <circle className="sg" cx="216" cy="42" r="4" />
    </>
  );
}

const map: Record<MockKind, () => React.JSX.Element> = {
  apps: Apps, form: Form, stats: Stats, crm: Crm, chat: Chat, pipeline: Pipeline, decision: Decision, analytics: Analytics, index: Index,
};

export default function Thumb({ kind }: { kind: MockKind }) {
  const Art = map[kind];
  return (
    <svg className="thumb" viewBox="0 0 240 150" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
