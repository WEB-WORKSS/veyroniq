import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, Linkedin, Send, CheckCircle2 } from "lucide-react";
import { SectionHead, Field, SubmitButton } from "../ui/primitives.jsx";
import { HearFrom, WhatNext } from "./Extra.jsx";
import { business, contact } from "../../data/business.js";
import { isEmail, isBusinessEmail } from "../../lib/utils.js";

export function Team() {
  return (
    <section id="team" className="border-y border-line bg-bg-2 py-24">
      <div className="wrap">
        <SectionHead eyebrow="Team" title={`The Team Behind ${business.name}`}
          lede={`${business.name} is an industrial AI software company founded in ${business.facts.foundingYear.value}. It is building a predictive maintenance platform that helps manufacturers and industrial operators prevent unexpected equipment failures and reduce production downtime.`} />
        {business.founders.map((p) => (
          <article key={p.name} className="relative grid items-center gap-10 overflow-hidden rounded-[20px] border border-line-2 bg-panel p-8 shadow-[0_24px_60px_-28px_rgba(15,23,42,.25)] md:grid-cols-[auto_1fr] md:p-12">
            {p.photo
              ? <img src={p.photo} alt={p.name} className="relative size-36 rounded-[28px] object-cover md:size-40" />
              : <div className="relative grid size-28 place-items-center rounded-[24px] bg-blue font-display text-4xl font-extrabold text-ink shadow-[0_24px_60px_-28px_rgba(15,23,42,.25)] md:size-40 md:text-5xl" aria-hidden="true">{p.initials}</div>}
            <div className="relative">
              <p className="eyebrow">Meet the founder</p>
              <h3 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-none">{p.name}</h3>
              <p className="mt-3 text-lg font-semibold text-cyan">{p.title}, {business.facts.linkedinCompanyUrl.value
                ? <a href={business.facts.linkedinCompanyUrl.value} className="underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan" rel="noopener noreferrer" target="_blank">{business.name}</a>
                : business.name}</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{p.bio}</p>
              {p.owns && <div className="mt-4 flex flex-wrap gap-2">{p.owns.map((o) => <span key={o} className="chip border-line-2 bg-bg-2 text-muted">{o}</span>)}</div>}
              <div className="mt-6 flex flex-wrap gap-3">
                {business.facts.linkedinCompanyUrl.value && <a href={business.facts.linkedinCompanyUrl.value} className="btn btn-primary" rel="noopener noreferrer" target="_blank"><Linkedin className="size-4" />{business.name} on LinkedIn</a>}
                <a href={`mailto:${p.email}`} className="btn btn-line"><Mail className="size-4" />{p.email}</a>
                {p.linkedin && <a href={p.linkedin} className="btn btn-line" rel="noopener" target="_blank"><Linkedin className="size-4" />LinkedIn</a>}
              </div>
            </div>
          </article>
        ))}
        <dl className="mt-6 grid overflow-hidden rounded-2xl border border-line bg-panel sm:grid-cols-2 lg:grid-cols-4">
          {[["Founded", business.facts.foundingYear.value], ["Category", business.category], ["Stage", business.stage.label], ["Company type", business.companyType]].map(([k, v]) => (
            <div key={k} className="border-line p-5 sm:border-l first:border-l-0"><dt className="font-mono text-[0.68rem] uppercase tracking-widest text-faint">{k}</dt><dd className="mt-1.5 font-display font-semibold text-ink">{v}</dd></div>
          ))}
        </dl>
        <HearFrom />
      </div>
    </section>
  );
}

export function Faq() {
  const Q = [
    ["Is Veyroniq available today?", "Veyroniq is building its initial product. The live demo is an interactive workspace using fictional data. Maintenance teams can request early access to take part as the platform is built."],
    ["What data does it need?", "Readings from vibration, temperature and pressure sensors, a list of assets, and maintenance history such as past work orders and failures. Supported data sources and connection methods will be confirmed with early-access teams."],
    ["Do we need new sensors?", "Not necessarily. Many plants already collect useful readings. Where coverage is missing, adding sensors to critical assets will be discussed during onboarding."],
    ["Does the AI control our equipment?", "No. Veyroniq detects, forecasts and recommends. Maintenance teams decide what to do and when, and nothing changes how machines operate."],
    ["Where will our data be stored?", "The proposed architecture stores data on AWS, designed so each customer's data is isolated and encrypted. Hosting regions will be confirmed with early-access customers."],
    ["What does the AI do?", "Models learn each machine's normal behaviour, flag drift from it and estimate failure windows for degrading parts. A language model only writes the plain-language summary of those results and lists the records it used. It never invents missing readings."],
    ["Who can change what?", "Technicians record inspections and findings, planners schedule work orders, and managers own asset records and alert settings. In the demo roles are not enforced; in production they are enforced on the server."],
    ["How much does it cost?", "Proposed launch pricing starts at $149 a month for up to 25 monitored assets. Final pricing is set with early-access customers, and no payment is taken today. See the Pricing page."],
    ["What is the live demo?", "A working version of the workspace that runs in your browser on a fictional plant. You can edit assets, acknowledge alerts, create work orders and export reports. Nothing is sent to a server, and you can reset it at any time."],
  ];
  return (
    <section id="faq" className="py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div><p className="eyebrow mb-3">FAQ</p><h2 className="h2">Questions maintenance teams ask</h2><a href={`mailto:${business.email}`} className="btn btn-line mt-6"><Mail className="size-4" />Email the founder</a></div>
        <div className="divide-y divide-line border-y border-line">
          {Q.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">{q}<span className="text-cyan transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const SIZES = ["1–50 employees", "51–200 employees", "201–1,000 employees", "1,000+ employees"];
const PLANS = ["Pilot", "Plant", "Enterprise", "Not sure yet"];
const MAX = 2000;
const USES = ["Predict equipment failures", "Monitor machine health", "Prioritise maintenance work", "Reduce downtime / analyse reliability", "Early-access partnership", "Other"];

export function Contact({ asPage = false }) {
  const [params] = useSearchParams();
  const [v, setV] = useState({ name: "", email: "", company: "", role: "", size: "", use: "", plan: "", message: "", consent: false, website: "" });
  useEffect(() => { const p = params.get("plan"); if (p && PLANS.includes(p)) setV((s) => ({ ...s, plan: p })); }, [params]);
  const [err, setErr] = useState({});
  const [state, setState] = useState({ status: "idle" });
  const set = (k) => (e) => { const val = e.target.type === "checkbox" ? e.target.checked : e.target.value; setV((s) => ({ ...s, [k]: val })); setErr((s) => ({ ...s, [k]: undefined })); };

  const validate = () => {
    const e = {};
    if (v.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!isEmail(v.email)) e.email = "Enter a valid email address.";
    else if (!isBusinessEmail(v.email)) e.email = "Please use your work email.";
    if (!v.company.trim()) e.company = "Company is required.";
    if (!v.size) e.size = "Select a company size.";
    if (!v.use) e.use = "Select a primary use case.";
    if (!v.message.trim()) e.message = "Tell us briefly what you would like to monitor.";
    else if (v.message.length > MAX) e.message = "Please keep it under 2,000 characters.";
    if (!v.consent) e.consent = "Please agree so we can reply to you.";
    setErr(e);
    return !Object.keys(e).length;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (v.website) return; // honeypot
    if (!validate()) return;
    setState({ status: "loading" });
    const payload = { name: v.name.trim(), email: v.email.trim(), company: v.company.trim(), role: v.role.trim(), companySize: v.size, useCase: v.use, plan: v.plan, message: v.message.trim(), consent: true, source: "veyroniq.site" };
    if (contact.leadEndpoint) {
      try {
        const r = await fetch(contact.leadEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
        if (!r.ok) throw new Error(String(r.status));
        setState({ status: "sent" });
      } catch {
        setState({ status: "error", message: `We couldn't send your request. Please email ${business.email} directly.` });
      }
      return;
    }
    // No form endpoint configured: hand off to the visitor's email app with everything filled in.
    const body = `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company}\nRole: ${payload.role || "-"}\nCompany size: ${payload.companySize}\nPrimary use case: ${payload.useCase}\nPlan of interest: ${payload.plan || "-"}\n\n${payload.message}`;
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(`Veyroniq inquiry: ${payload.company}`)}&body=${encodeURIComponent(body)}`;
    setState({ status: "mailto" });
  };

  return (
    <section id="contact" className="border-t border-line bg-bg-2 py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow mb-3">Early access</p>
          {asPage ? <h1 className="h2">Request early access</h1> : <h2 className="h2">Request early access</h2>}
          <p className="lede">Early-access teams get a pilot on one production line, a direct line to the founder and a say in what we build next. Ask about pricing or tell us which failures cost you the most.</p>
          <a href={`mailto:${business.email}`} className="mt-8 flex items-center gap-3 rounded-2xl border border-line p-5 hover:border-cyan">
            <Mail className="size-5 text-cyan" /><span><span className="block text-xs text-faint">Email</span><span className="font-semibold text-ink">{business.email}</span></span>
          </a>
          {business.facts.linkedinCompanyUrl.status === "verified" && business.facts.linkedinCompanyUrl.value && (
            <a href={business.facts.linkedinCompanyUrl.value} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-3 rounded-2xl border border-line p-5 hover:border-cyan">
              <Linkedin className="size-5 text-cyan" /><span><span className="block text-xs text-faint">LinkedIn</span><span className="font-semibold text-ink">Follow Veyroniq</span></span>
            </a>
          )}
          <WhatNext />
          <p className="mt-4 text-xs text-faint">No commitment: a request is not a subscription. Please don't include confidential plant data in this form.</p>
        </div>
        <div className="card p-6 md:p-8">
          {state.status === "sent" ? (
            <div className="py-10 text-center"><CheckCircle2 className="mx-auto size-10 text-ok" /><h3 className="mt-4 text-xl font-bold">Thanks — your request was sent.</h3><p className="mt-2 text-sm text-muted">We'll reply to {v.email}.</p></div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
              <div className="hidden" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" value={v.website} onChange={set("website")} tabIndex={-1} autoComplete="off" /></label></div>
              <Field label="Full name" error={err.name}>{(a) => <input {...a} className="input" autoComplete="name" value={v.name} onChange={set("name")} />}</Field>
              <Field label="Business email" error={err.email}>{(a) => <input {...a} type="email" className="input" autoComplete="email" value={v.email} onChange={set("email")} />}</Field>
              <Field label="Company" error={err.company}>{(a) => <input {...a} className="input" autoComplete="organization" value={v.company} onChange={set("company")} />}</Field>
              <Field label="Role (optional)">{(a) => <input {...a} className="input" autoComplete="organization-title" value={v.role} onChange={set("role")} placeholder="e.g. Reliability engineer" />}</Field>
              <Field label="Company size" error={err.size}>{(a) => <select {...a} className="input" value={v.size} onChange={set("size")}><option value="">Select</option>{SIZES.map((s) => <option key={s}>{s}</option>)}</select>}</Field>
              <Field label="Plan of interest (optional)">{(a) => <select {...a} className="input" value={v.plan} onChange={set("plan")}><option value="">Select</option>{PLANS.map((s) => <option key={s}>{s}</option>)}</select>}</Field>
              <Field label="Primary use case" error={err.use}>{(a) => <select {...a} className="input" value={v.use} onChange={set("use")}><option value="">Select</option>{USES.map((s) => <option key={s}>{s}</option>)}</select>}</Field>
              <Field label="What would you like to monitor?" error={err.message} hint={`Which equipment failures cost you the most today? ${v.message.length}/${MAX}`} className="sm:col-span-2">{(a) => <textarea {...a} rows={4} maxLength={MAX} className="input" value={v.message} onChange={set("message")} />}</Field>
              <div className="sm:col-span-2">
                <label className="flex items-start gap-2.5 text-sm text-muted"><input type="checkbox" className="mt-1 size-4 accent-[#1F5BF0]" checked={v.consent} onChange={set("consent")} aria-invalid={!!err.consent} aria-describedby={err.consent ? "consent-err" : undefined} />I agree that {business.name} may contact me about this request.</label>
                {err.consent && <p id="consent-err" className="mt-1.5 text-xs text-crit">{err.consent}</p>}
              </div>
              {state.status === "error" && <p role="alert" className="text-sm text-crit sm:col-span-2">{state.message}</p>}
              {state.status === "mailto" && <p role="status" className="text-sm text-muted sm:col-span-2">Your email app should have opened with the message ready — press send there. If nothing opened, email <a className="text-cyan underline" href={`mailto:${business.email}`}>{business.email}</a>.</p>}
              <div className="sm:col-span-2"><SubmitButton loading={state.status === "loading"}><Send className="size-4" />{contact.leadEndpoint ? "Request early access" : "Continue in email"}</SubmitButton>{!contact.leadEndpoint && <p className="mt-2 text-xs text-faint">Your request opens as a pre-filled email to {business.email}.</p>}</div>
              <p className="text-xs text-faint sm:col-span-2">We use these details only to reply to you. See our <a href="/privacy" className="underline">Privacy Policy</a>.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
