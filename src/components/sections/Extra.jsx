import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, ExternalLink, Eye, Users, ShieldCheck, ListChecks, History, Lock, Bot, MessageSquareText, PlayCircle } from "lucide-react";
import { SectionHead } from "../ui/primitives.jsx";
import { business } from "../../data/business.js";

/** Heading block for inner pages. */
export function PageIntro({ eyebrow, title, lede, children }) {
  return (
    <section className="border-b border-line bg-bg-2 pb-14 pt-16 sm:pt-20">
      <div className="wrap max-w-[860px]">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h1 className="text-[clamp(2.1rem,4.6vw,3.4rem)] font-extrabold leading-[1.05]">{title}</h1>
        {lede && <p className="lede mt-5">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

const STATS = [
  { v: "$1.4T", t: "estimated yearly cost of unplanned downtime for the world's 500 largest companies, about 11% of their revenue.", s: "Siemens, The True Cost of Downtime 2024", href: "https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024_original.pdf" },
  { v: "$2.3M", t: "per hour: the cost Siemens reports for an idle production line at a large automotive plant.", s: "Siemens, The True Cost of Downtime 2024", href: "https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024_original.pdf" },
  { v: "8–12%", t: "lower maintenance cost the US Department of Energy estimates for a predictive programme compared with a typical preventive one.", s: "US DOE FEMP, O&M Best Practices Guide, Release 3.0", href: "https://www.energy.gov/eere/femp/articles/operations-and-maintenance-best-practices-guide-achieving-operational-efficiency" },
];

export function IndustryStats() {
  return (
    <div className="mt-10">
      <div className="grid gap-4 md:grid-cols-3">
        {STATS.map((x) => (
          <figure key={x.v} className="rounded-2xl border border-line bg-panel p-6">
            <p className="font-display text-4xl font-extrabold text-blue">{x.v}</p>
            <figcaption className="mt-2 text-sm leading-relaxed text-muted">{x.t}</figcaption>
            <a href={x.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs text-faint underline-offset-2 hover:text-ink hover:underline">Source: {x.s}<ExternalLink className="size-3" /></a>
          </figure>
        ))}
      </div>
      <p className="mt-3 text-xs text-faint">Published third-party figures describing the wider industry. They are not Veyroniq results.</p>
    </div>
  );
}

export function TodayVs() {
  const today = ["Machines run until they break, or are serviced on a fixed calendar.", "Sensor readings sit in separate historians, PLCs and spreadsheets.", "Alarms fire on single fixed thresholds, so teams learn to ignore them.", "Technicians walk inspection rounds on healthy equipment.", "Nobody can show later why a repair was or wasn't planned."];
  const withV = ["Work is planned when each machine's own data says so.", "Vibration, temperature, pressure and service history sit in one asset record.", "Alerts fire when behaviour drifts from that machine's normal, with the signals shown.", "Technicians go to the highest-risk asset first, with the likely fault and parts.", "Every alert, decision and work order is recorded against the asset."];
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-line p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-crit">Today</p>
        <ul className="mt-4 space-y-3 text-sm text-muted">{today.map((t) => <li key={t} className="flex gap-2.5"><Minus className="mt-0.5 size-4 shrink-0 text-crit" />{t}</li>)}</ul>
      </div>
      <div className="rounded-2xl border border-blue/40 bg-blue/[0.03] p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-ok">With {business.name}</p>
        <ul className="mt-4 space-y-3 text-sm text-ink/90">{withV.map((t) => <li key={t} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{t}</li>)}</ul>
      </div>
    </div>
  );
}

const CMP_COLS = ["Run-to-failure", "Calendar-based PM", "CMMS / spreadsheets", business.name];
const CMP = [
  ["Warning before a failure", "None", "Only if it falls on an inspection", "Not tracked", "From changing machine behaviour"],
  ["Uses vibration, temperature and pressure together", "No", "Manual readings", "Readings stored separately", "Scored together per asset"],
  ["Alert thresholds", "None", "Fixed limits", "Fixed limits", "Learned from each machine's normal"],
  ["Estimated failure window", "No", "No", "No", "With a confidence range"],
  ["What to fix first", "Whatever broke", "Whatever is due", "Manual triage", "Ranked by risk to production"],
  ["Record of why work was planned", "None", "Schedule only", "Work order notes", "Alert, signals and decision kept together"],
];

export function Comparison() {
  return (
    <section id="compare" className="border-y border-line bg-bg-2 py-24">
      <div className="wrap">
        <SectionHead eyebrow="Why Veyroniq" title="How it compares with the way maintenance is planned today."
          lede="Veyroniq works alongside your CMMS, your technicians and your existing sensors. It gives them one ranked view of which machine needs attention and why." />
        <div className="overflow-x-auto rounded-2xl border border-line bg-panel">
          <table className="w-full min-w-[760px] text-sm">
            <caption className="sr-only">Comparison of maintenance approaches</caption>
            <thead><tr><th className="th">Capability</th>{CMP_COLS.map((c, i) => <th key={c} className={`th ${i === 3 ? "text-blue" : ""}`}>{c}</th>)}</tr></thead>
            <tbody>{CMP.map(([k, ...v]) => <tr key={k}><td className="td font-medium text-ink">{k}</td>{v.map((x, i) => <td key={i} className={`td ${i === 3 ? "font-medium text-ink" : "text-muted"}`}>{x}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function AiUse() {
  const does = ["Learns each machine's normal behaviour across load and speed", "Flags readings and combinations of readings that drift from that normal", "Estimates a failure window for degrading components, with a confidence range", "Writes a plain-language summary of what changed and what to check, citing the asset's own records"];
  const doesnt = ["Change how any machine operates or trigger equipment actions", "Close, approve or schedule work on its own", "Invent readings that are missing: gaps are shown as gaps", "Use one customer's data to answer another customer's questions"];
  return (
    <section id="ai" className="py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead className="mb-8" eyebrow="AI, used carefully" title="Detects, forecasts and explains. People decide."
            lede="Models score the data and estimate failure windows; a language model only turns those results into a readable note. Every alert shows the signals behind it, so an engineer can check the reasoning." />
          <div className="grid gap-4 sm:grid-cols-2">
            <div><p className="mb-3 text-sm font-bold text-ok">What the AI does</p><ul className="space-y-2.5 text-sm text-muted">{does.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{x}</li>)}</ul></div>
            <div><p className="mb-3 text-sm font-bold text-crit">What it never does</p><ul className="space-y-2.5 text-sm text-muted">{doesnt.map((x) => <li key={x} className="flex gap-2"><Minus className="mt-0.5 size-4 shrink-0 text-crit" />{x}</li>)}</ul></div>
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between"><p className="flex items-center gap-2 text-sm font-bold"><MessageSquareText className="size-4 text-cyan" />Ask about this plant</p><span className="chip border-warn/30 bg-warn/10 text-warn">Sample data</span></div>
          <div className="mt-5 space-y-4 text-sm">
            <p className="ml-auto max-w-[85%] rounded-xl bg-blue px-4 py-3 text-white">Which assets on Line 3 need attention this week?</p>
            <div className="max-w-[92%] rounded-xl border border-line bg-bg-2 px-4 py-3 text-ink/90">
              <p>Two assets. <b>P-204 Transfer pump</b>: vibration velocity has risen from 4.8 to 6.9 mm/s RMS over 12 days at constant load, with bearing temperature up 6 °C. Likely drive-end bearing wear; estimated window 18–26 days. <b>G-118 Capper gearbox</b> is on watch: oil temperature trending up, no vibration change yet.</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-faint"><Bot className="size-3.5" />From records P-204, G-118 · readings since 1 Nov</p>
            </div>
            <p className="ml-auto max-w-[85%] rounded-xl bg-blue px-4 py-3 text-white">Will the gearbox fail before the next planned stop?</p>
            <div className="max-w-[92%] rounded-xl border border-line bg-bg-2 px-4 py-3 text-ink/90">
              <p>There isn't enough evidence for a failure window on G-118 yet. Only oil temperature has changed. I'd suggest adding an oil sample to the next inspection.</p>
            </div>
          </div>
          <Link to="/demo" className="btn btn-line mt-6 w-full"><PlayCircle className="size-4" />Try it in the live demo</Link>
        </div>
      </div>
    </section>
  );
}

const SAFEGUARDS = [
  [Eye, "Every alert is explainable", "Alerts list the signals that changed, by how much, and against which baseline, so engineers can check the reasoning."],
  [Users, "People make the call", "Recommendations support maintenance teams. Nothing is scheduled, approved or sent to a machine automatically."],
  [ListChecks, "Missing data stays missing", "A sensor gap is shown as a gap. Health scores and forecasts say when they're working from incomplete data."],
  [Lock, "Plant data kept separate", "The architecture isolates each customer's data and encrypts it in transit and at rest."],
  [ShieldCheck, "Roles, enforced", "Technicians, planners and managers each get only the actions they need. Production enforces roles on the server."],
  [History, "Everything recorded", "Alerts, decisions, work orders and changes to asset records are kept in an activity log."],
];

export function Safeguards({ link = true }) {
  return (
    <section id="safeguards" className="py-24">
      <div className="wrap">
        <SectionHead eyebrow="Safeguards" title="Built for teams that have to trust the alert." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SAFEGUARDS.map(([I, t, d]) => <div key={t} className="rounded-2xl border border-line p-6"><I className="size-5 text-cyan" /><h3 className="mt-3 text-base font-bold">{t}</h3><p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p></div>)}
        </div>
        {link && <Link to="/security" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline">Security and safeguards in detail <ArrowRight className="size-4" /></Link>}
      </div>
    </section>
  );
}

const ROADMAP = [
  { k: "Now", t: "Live demo & early access", on: true, items: ["Interactive demo workspace on a sample plant", "Asset health, alerts, work orders, inspections and reports", "Proposed AWS architecture defined", "Early-access requests open"] },
  { k: "Next", t: "Pilot on one line", items: ["Telemetry ingestion from your existing sensors", "Your own assets, lines and maintenance history", "First anomaly-detection models on pilot data"] },
  { k: "Then", t: "General availability", items: ["Failure-window forecasting", "Ranked maintenance recommendations", "Sign-in with roles enforced on the server", "Pricing confirmed with pilot customers"] },
  { k: "Later", t: "Exploring with pilot teams", items: ["CMMS integrations", "Multi-site fleet views", "Spare-parts planning from forecasts"] },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="py-24">
      <div className="wrap">
        <SectionHead eyebrow="Roadmap" title={`Where ${business.name} is going`} lede="Built with early-access maintenance teams. The order is our plan and may change based on what pilots teach us." />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {ROADMAP.map((p) => (
            <li key={p.k} className={`card p-6 ${p.on ? "border-cyan/50" : ""}`}>
              <p className={`font-mono text-xs uppercase tracking-widest ${p.on ? "text-cyan" : "text-faint"}`}>{p.k}</p>
              <h3 className="mt-1 text-lg font-bold">{p.t}</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">{p.items.map((i) => <li key={i} className="flex gap-2"><span className={p.on ? "text-cyan" : "text-faint"}>•</span>{i}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="border-t border-line py-20">
      <div className="wrap flex flex-col items-start justify-between gap-6 rounded-[20px] border border-blue/40 bg-blue/[0.05] p-8 md:flex-row md:items-center md:p-12">
        <div>
          <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-tight">Plan your next repair before the machine plans it for you.</h2>
          <p className="mt-2 text-muted">Explore the demo on a sample plant, or talk to us about a pilot on one of your lines.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn btn-primary btn-lg">Request early access</Link>
          <Link to="/demo" className="btn btn-line btn-lg"><PlayCircle className="size-4" />Explore the live demo</Link>
        </div>
      </div>
    </section>
  );
}

export function WhatNext() {
  const s = ["The founder replies to arrange a short call.", "We look at your critical assets, sensors and maintenance history.", "If it's a fit, we scope a pilot on one line."];
  return (
    <div className="mt-8 rounded-2xl border border-line p-5">
      <p className="text-sm font-bold">What happens next</p>
      <ol className="mt-3 space-y-2 text-sm text-muted">{s.map((x, i) => <li key={x} className="flex gap-3"><span className="font-mono text-cyan">{i + 1}.</span>{x}</li>)}</ol>
    </div>
  );
}

export function HearFrom() {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-panel p-6">
      <p className="eyebrow">We'd like to hear from</p>
      <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-3">
        {["Plants willing to pilot on one line", "Maintenance and reliability engineers", "Advisors who know industrial maintenance"].map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{x}</li>)}
      </ul>
    </div>
  );
}
