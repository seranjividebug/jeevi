# Content to confirm before going live

Everything on the site comes from your own description of your work. Nothing is invented, but these points were
assumed or generalised, so please check each one.

1. **"4+ years"** – counted from February 2021 (TNQ). Change in `src/data/site.ts` if you count only development roles.
2. **Kerry Indev Logistics** – employer, your role and the "CHA" (customs house agent) wording.
3. **AI leave chatbot** – shown as delivered at ZestI. Confirm it was production, not a proof of concept.
4. **AI approval and rejection engine (project 07)** – labelled *Proof of concept* everywhere. Keep or change the label in `src/data/projects.ts` (`poc: true`).
5. **Tools per project** – e.g. Node.js and PostgreSQL for Cardinality, Redshift for SAPI, SharePoint/Google Sheets for the US staffing tracker, Power Apps/Power Automate for Kerry Indev.
6. **"Problem" paragraphs** – written as domain framings of why each system exists, not as client statements.
7. **Client names** – confirm each may be named publicly (Tata Electronics, Cardinality, FCSC, Kerry Indev).
8. **Impact lines** – deliberately contain no metrics. Add real numbers only if you can back them up.
9. **Phone number** is public on the site and inside the resume PDF. Remove it from `src/data/site.ts` and the PDF if you prefer.
10. **Resume** – `public/Seranjivi_K_Resume.pdf` is the one made earlier; replace it whenever the resume changes.
11. **Photo, testimonials, screenshots** – none included on purpose.
