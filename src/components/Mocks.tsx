import { useState } from "react";
import type { MockKind } from "../data/types";
import "./Mocks.css";

// Conceptual visuals. They illustrate how each product works; they are not screenshots
// and carry no real client data. Every frame is labelled "Conceptual visual".

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mock" role="group" aria-label={`${title}. Conceptual visual, not a screenshot.`}>
      <div className="mock-bar"><span>{title}</span><em>Conceptual visual</em></div>
      <div className="mock-body">{children}</div>
    </div>
  );
}

const Skel = ({ w = "70%" }: { w?: string }) => <span className="skel" style={{ width: w }} />;

/* 1. Tata Electronics: five connected applications */
const appsList = ["Employee Access", "Contractor Material", "NDA", "Vehicle Access Pass", "Smart Device"];
const steps = ["Requested", "Reviewed", "Approved", "Issued"];
function AppsMock() {
  const [sel, setSel] = useState(0);
  const [step, setStep] = useState(1);
  return (
    <Frame title="Five applications, one approval pattern">
      <div className="split">
        <ul className="pick" role="tablist" aria-label="Application">
          {appsList.map((a, i) => (
            <li key={a}>
              <button role="tab" aria-selected={sel === i} className={sel === i ? "on" : ""} onClick={() => { setSel(i); setStep(1); }}>{a}</button>
            </li>
          ))}
        </ul>
        <div>
          <h4 className="mock-h">{appsList[sel]} request</h4>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s} className={i <= step ? "done" : ""}><span>{i + 1}</span>{s}</li>
            ))}
          </ol>
          <div className="row-skel"><Skel w="40%" /><Skel w="25%" /></div>
          <div className="row-skel"><Skel w="55%" /><Skel w="20%" /></div>
          <p className="mock-meta">Role-based approval · audit trail recorded</p>
          <button className="mini" onClick={() => setStep((s) => (s + 1) % steps.length)}>Advance a step</button>
        </div>
      </div>
    </Frame>
  );
}

/* 2. Cardinality: dynamic form + roles */
const roles = ["Case worker", "Supervisor", "Auditor"] as const;
const fieldsByRole: Record<(typeof roles)[number], { f: string; edit: boolean; err?: string }[]> = {
  "Case worker": [{ f: "Case summary", edit: true }, { f: "Contact date", edit: true, err: "Date is required" }, { f: "Safety assessment", edit: true }, { f: "Supervisor decision", edit: false }],
  Supervisor: [{ f: "Case summary", edit: false }, { f: "Contact date", edit: false }, { f: "Safety assessment", edit: false }, { f: "Supervisor decision", edit: true }],
  Auditor: [{ f: "Case summary", edit: false }, { f: "Contact date", edit: false }, { f: "Safety assessment", edit: false }],
};
function FormMock() {
  const [role, setRole] = useState<(typeof roles)[number]>("Case worker");
  return (
    <Frame title="Dynamic form, configured not coded">
      <div className="seg" role="tablist" aria-label="View as role">
        {roles.map((r) => (
          <button key={r} role="tab" aria-selected={role === r} className={role === r ? "on" : ""} onClick={() => setRole(r)}>{r}</button>
        ))}
      </div>
      <div className="fields">
        {fieldsByRole[role].map((x) => (
          <label key={x.f} className={`field ${x.edit ? "" : "ro"} ${x.err ? "bad" : ""}`}>
            <span>{x.f}{!x.edit && " · read only"}</span>
            <i><Skel w={x.edit ? "60%" : "35%"} /></i>
            {x.err && <small>{x.err}</small>}
          </label>
        ))}
      </div>
      <p className="mock-meta">Switch role to see which parts of the form each person can edit.</p>
    </Frame>
  );
}

/* 3. FCSC: bilingual statistics */
const topics = [
  { en: "Population", ar: "السكان", v: 62 },
  { en: "Economy", ar: "الاقتصاد", v: 85 },
  { en: "Trade", ar: "التجارة", v: 48 },
  { en: "Education", ar: "التعليم", v: 70 },
  { en: "Health", ar: "الصحة", v: 56 },
  { en: "Energy", ar: "الطاقة", v: 40 },
];
function StatsMock() {
  const [ar, setAr] = useState(false);
  const [pick, setPick] = useState(1);
  return (
    <Frame title={ar ? "الإحصاءات" : "Statistics"}>
      <div className="seg" role="tablist" aria-label="Language">
        <button role="tab" aria-selected={!ar} className={!ar ? "on" : ""} onClick={() => setAr(false)}>English</button>
        <button role="tab" aria-selected={ar} className={ar ? "on" : ""} onClick={() => setAr(true)} lang="ar">العربية</button>
      </div>
      <div className="bars" dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"}>
        {topics.map((t, i) => (
          <button key={t.en} className={`bar ${pick === i ? "on" : ""}`} onClick={() => setPick(i)} aria-pressed={pick === i}>
            <span className="bar-l">{ar ? t.ar : t.en}</span>
            <span className="bar-t"><span style={{ width: `${t.v}%` }} /></span>
          </button>
        ))}
      </div>
      <p className="mock-meta">Illustrative values. Select a topic to focus it.</p>
    </Frame>
  );
}

/* 4. Enterprise CRM */
const crmModules: Record<string, string[]> = {
  Dashboard: ["Pipeline", "Activity", "Forecast"],
  Clients: ["Client", "Owner", "Status"],
  Partners: ["Partner", "Type", "Status"],
  Leads: ["Lead", "Source", "Stage"],
  Opportunities: ["Opportunity", "Stage", "Value"],
  "Action Items": ["Task", "Owner", "Due"],
  "Sales Activity Tracker": ["Activity", "Owner", "Date"],
  "Forecast Tracker": ["Period", "Target", "Forecast"],
};
function CrmMock() {
  const [m, setM] = useState("Dashboard");
  const cols = crmModules[m];
  return (
    <Frame title="Sales workspace">
      <div className="split crm">
        <ul className="pick" role="tablist" aria-label="Module">
          {Object.keys(crmModules).map((k) => (
            <li key={k}><button role="tab" aria-selected={m === k} className={m === k ? "on" : ""} onClick={() => setM(k)}>{k}</button></li>
          ))}
        </ul>
        <div>
          <h4 className="mock-h">{m}</h4>
          {m === "Dashboard" ? (
            <div className="funnel">
              {["Leads", "Opportunities", "Forecast"].map((s, i) => (
                <div key={s} className="fun" style={{ width: `${100 - i * 24}%` }}>{s}</div>
              ))}
            </div>
          ) : (
            <table className="mtable">
              <thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>
                {[0, 1, 2].map((r) => (
                  <tr key={r}>{cols.map((c) => <td key={c}><Skel w={`${50 + ((r * 17 + c.length * 7) % 40)}%`} /></td>)}</tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* 5. Leave chatbot */
type Msg = { who: "me" | "bot"; t: string };
const replies: Record<string, Msg[]> = {
  "Apply for leave": [{ who: "me", t: "I need leave next Monday and Tuesday." }, { who: "bot", t: "Two days of leave, Monday to Tuesday. Shall I send it to your manager for approval?" }],
  "Check balance": [{ who: "me", t: "What is my leave balance?" }, { who: "bot", t: "I will read it from the leave system and show it here." }],
  "Track status": [{ who: "me", t: "Where is my request?" }, { who: "bot", t: "Waiting for your manager. You will get a notification when it changes." }],
};
function ChatMock() {
  const [log, setLog] = useState<Msg[]>([{ who: "bot", t: "Hi, how can I help with leave today?" }]);
  return (
    <Frame title="Leave assistant">
      <div className="chat" aria-live="polite">
        {log.map((m, i) => <p key={i} className={`msg ${m.who}`}>{m.t}</p>)}
      </div>
      <div className="quick">
        {Object.keys(replies).map((q) => (
          <button key={q} className="mini" onClick={() => setLog((l) => [...l, ...replies[q]].slice(-8))}>{q}</button>
        ))}
      </div>
    </Frame>
  );
}

/* 6 & 8. Pipelines */
const pipelines: Record<string, { title: string; stages: string[] }> = {
  "kerry-indev-cha": { title: "Customs clearance stages", stages: ["Documents", "Validated", "Filed", "Cleared", "Released"] },
  "us-staffing-tracker": { title: "Recruitment workflow", stages: ["Requirement", "Sourcing", "Submitted", "Interview", "Placed"] },
};
function PipelineMock({ slug }: { slug: string }) {
  const p = pipelines[slug];
  const [on, setOn] = useState(0);
  return (
    <Frame title={p.title}>
      <div className="kan">
        {p.stages.map((s, i) => (
          <button key={s} className={`col ${on === i ? "on" : ""}`} onClick={() => setOn(i)} aria-pressed={on === i}>
            <span className="col-h">{s}</span>
            {Array.from({ length: [2, 3, 1, 2, 1][i] }).map((_, k) => <span key={k} className="card-s"><Skel w="80%" /><Skel w="45%" /></span>)}
          </button>
        ))}
      </div>
      <p className="mock-meta">{on === 0 ? "Start of the flow." : on === p.stages.length - 1 ? "End of the flow." : `Stage ${on + 1} of ${p.stages.length}: data is validated before the next one.`}</p>
    </Frame>
  );
}

/* 7. Decision engine */
type Case = { id: string; label: string; path: ("rules" | "ai" | "man")[]; out: string };
const cases: Case[] = [
  { id: "a", label: "Meets every rule", path: ["rules"], out: "AUTO_APPROVED" },
  { id: "b", label: "Breaks a hard rule", path: ["rules"], out: "AUTO_REJECTED" },
  { id: "c", label: "Needs judgement", path: ["rules", "ai", "man"], out: "MANUAL_REVIEW" },
];
const layerName = { rules: "1 · Rule-based validation", ai: "2 · AI decision analysis", man: "3 · Manual review fallback" } as const;
function DecisionMock() {
  const [c, setC] = useState(cases[2]);
  return (
    <Frame title="Decision contract (proof of concept)">
      <div className="seg" role="tablist" aria-label="Sample request">
        {cases.map((x) => <button key={x.id} role="tab" aria-selected={c.id === x.id} className={c.id === x.id ? "on" : ""} onClick={() => setC(x)}>{x.label}</button>)}
      </div>
      <ol className="layers">
        {(["rules", "ai", "man"] as const).map((k) => {
          const used = c.path.includes(k);
          return <li key={k} className={used ? "used" : ""}>{layerName[k]}<em>{used ? "reached" : "skipped"}</em></li>;
        })}
      </ol>
      <p className={`outcome ${c.out}`}><span>Outcome</span>{c.out}</p>
    </Frame>
  );
}

/* 9. Analytics */
const series = [30, 44, 38, 62, 55, 78, 70];
function AnalyticsMock() {
  const [f, setF] = useState("All");
  const filters = ["All", "Region", "Product", "Period"];
  const pts = series.map((v, i) => `${i * 50 + 10},${100 - v}`).join(" ");
  return (
    <Frame title="Analytics presentation">
      <div className="seg" role="tablist" aria-label="Filter">
        {filters.map((x) => <button key={x} role="tab" aria-selected={f === x} className={f === x ? "on" : ""} onClick={() => setF(x)}>{x}</button>)}
      </div>
      <svg viewBox="0 0 320 110" className="chart" role="img" aria-label="Illustrative line and bar chart">
        {series.map((v, i) => <rect key={i} x={i * 50 + 2} y={100 - v * 0.7} width="16" height={v * 0.7} className={f === "All" || i % 2 === (filters.indexOf(f) % 2) ? "on" : ""} />)}
        <polyline points={pts} fill="none" />
      </svg>
      <p className="mock-meta">Illustrative values. The filter changes the focus.</p>
    </Frame>
  );
}

/* 10. SAPI */
function IndexMock() {
  const rows = [88, 76, 71, 64, 52, 41];
  const [pick, setPick] = useState(0);
  return (
    <Frame title="Index explorer">
      <ol className="rank">
        {rows.map((v, i) => (
          <li key={i}>
            <button className={pick === i ? "on" : ""} onClick={() => setPick(i)} aria-pressed={pick === i}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <span>Entity {String.fromCharCode(65 + i)}</span>
              <span className="bar-t"><span style={{ width: `${v}%` }} /></span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mock-meta">Illustrative ranking. Real index data is not shown here.</p>
    </Frame>
  );
}

export default function Mock({ kind, slug }: { kind: MockKind; slug: string }) {
  switch (kind) {
    case "apps": return <AppsMock />;
    case "form": return <FormMock />;
    case "stats": return <StatsMock />;
    case "crm": return <CrmMock />;
    case "chat": return <ChatMock />;
    case "pipeline": return <PipelineMock slug={slug} />;
    case "decision": return <DecisionMock />;
    case "analytics": return <AnalyticsMock />;
    case "index": return <IndexMock />;
  }
}
