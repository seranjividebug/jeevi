import ChapterHead from "./ChapterHead";
import { useState, type FormEvent } from "react";
import { site } from "../data/site";
import { FileDown, Mail, MapPin, Phone, Send, Users } from "lucide-react";
import { Glyph, TechIcon } from "./icons";
import "./Contact.css";

const KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
type State = { s: "idle" | "sending" | "ok" | "err" | "mail"; msg?: string };

export default function Contact() {
  const [st, setSt] = useState<State>({ s: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();
    if (f.get("botcheck")) return;

    if (!KEY) {
      // Honest fallback: no backend key is configured, so open the visitor's own mail app.
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio enquiry from " + name)}&body=${encodeURIComponent(body)}`;
      setSt({ s: "mail", msg: "Your email app should open with the message filled in. Nothing has been sent yet." });
      return;
    }
    setSt({ s: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: KEY, subject: `Portfolio enquiry from ${name}`, from_name: name, name, email, message }),
      });
      const data = await res.json();
      if (data.success) { setSt({ s: "ok", msg: "Thank you. Your message was sent and I will reply by email." }); e.currentTarget.reset(); }
      else setSt({ s: "err", msg: "The message could not be sent. Please email me directly instead." });
    } catch {
      setSt({ s: "err", msg: "Network problem. Please try again, or email me directly." });
    }
  }

  return (
    <section className="section" id="contact" aria-labelledby="ct-h" data-tone="dark">
      <div className="wrap">
        <ChapterHead id="contact" label="Contact" headingId="ct-h">Let us build something that runs itself.</ChapterHead>
        <div className="ct">
          <div className="ct-info">
            <p className="lede">Hiring for a low-code, automation or enterprise integration role, or have a process worth digitising? Write to me.</p>
            <ul className="ct-list">
              <li><span className="mono"><Glyph icon={Mail} size={16} />Email</span><a href={`mailto:${site.email}`} className="link">{site.email}</a></li>
              <li><span className="mono"><Glyph icon={Phone} size={16} />Phone</span><a href={`tel:${site.phoneHref}`} className="link">{site.phone}</a></li>
              <li><span className="mono"><Glyph icon={Users} size={16} />LinkedIn</span><a href={site.linkedin} className="link" target="_blank" rel="noopener noreferrer">{site.linkedinLabel}</a></li>
              <li><span className="mono"><Glyph icon={FileDown} size={16} />Resume</span><a href={site.resume} download className="link">Download PDF</a></li>
            </ul>
            <div className="ct-card">
              <p className="ct-name">{site.displayName}</p>
              <p className="ct-where"><Glyph icon={MapPin} size={18} />{site.location}</p>
              <p className="muted">Low-code, automation and enterprise integration work, built with:</p>
              <ul className="ct-logos" aria-label="Core technology">
                {["React.js", "Node.js", "Python", "PostgreSQL", "Flutter", "Power Apps", "n8n", "Figma"].map((t) => <li key={t} title={t}><TechIcon name={t} size={22} /></li>)}
              </ul>
            </div>
          </div>
          <form className="ct-form" onSubmit={submit} noValidate={false}>
            <label>Name<input name="name" type="text" required autoComplete="name" maxLength={80} /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" maxLength={120} /></label>
            <label>Message<textarea name="message" required rows={5} maxLength={2000} /></label>
            <input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
            <button className="btn" type="submit" disabled={st.s === "sending"}>{st.s === "sending" ? "Sending…" : <>Send message <Glyph icon={Send} size={17} /></>}</button>
            <p className={`ct-status ${st.s}`} role="status" aria-live="polite">{st.msg}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
