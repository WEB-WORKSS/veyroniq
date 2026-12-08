import { useState } from "react";
import { Link } from "react-router-dom";
import { Calculator, Radio, Database, Wrench, FileSpreadsheet, Timer, BellOff, ThumbsUp, TrendingDown, ArrowRight } from "lucide-react";
import { SectionHead } from "../ui/primitives.jsx";

const money = (n) => (Number.isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) : "–");
const num = (v) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : 0; };

/** Downtime cost calculator. Every input is the visitor's own; nothing here is a Veyroniq result. */
export function DowntimeCalculator() {
  const [v, setV] = useState({ hours: 40, cost: 25000, share: 20 });
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));
  const yearly = num(v.hours) * num(v.cost);
  const share = Math.min(100, num(v.share));
  const avoided = (yearly * share) / 100;

  return (
    <section id="calculator" className="py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <SectionHead className="mb-0" eyebrow="Build your business case" title="What does unplanned downtime cost your plant?"
          lede="Enter your own figures. The calculator shows what downtime costs you today and what it would be worth to plan a share of it into scheduled stops. It is simple arithmetic on your numbers, not a promise of results." />
        <div className="card p-6 md:p-8">
          <p className="flex items-center gap-2 text-sm font-bold"><Calculator className="size-4 text-cyan" />Downtime cost calculator</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm"><span className="mb-1.5 block text-muted">Unplanned downtime hours per year</span>
              <input className="input" type="number" min="0" step="1" inputMode="numeric" value={v.hours} onChange={set("hours")} /></label>
            <label className="block text-sm"><span className="mb-1.5 block text-muted">Cost per hour of downtime (USD)</span>
              <input className="input" type="number" min="0" step="500" inputMode="numeric" value={v.cost} onChange={set("cost")} /></label>
            <label className="block text-sm sm:col-span-2"><span className="mb-1.5 flex justify-between text-muted"><span>Share of that downtime you could plan in advance</span><b className="text-ink">{share}%</b></span>
              <input className="w-full accent-[#5B8CFF]" type="range" min="0" max="60" step="5" value={share} onChange={set("share")} aria-label="Share of downtime planned in advance" /></label>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2" aria-live="polite">
            <div className="rounded-2xl border border-line bg-bg-2 p-5"><p className="text-xs text-faint">Unplanned downtime today</p><p className="mt-1 font-display text-3xl font-extrabold text-crit">{money(yearly)}</p><p className="text-xs text-faint">per year</p></div>
            <div className="rounded-2xl border border-blue/40 bg-blue/[0.04] p-5"><p className="text-xs text-faint">Value of planning {share}% of it</p><p className="mt-1 font-display text-3xl font-extrabold text-blue">{money(avoided)}</p><p className="text-xs text-faint">per year, before repair and parts costs</p></div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-faint">How it works: hours × cost per hour = yearly downtime cost; that × the share you choose = value of planning it. Planned repairs still cost time and parts, so treat the second figure as an upper bound. Not sure of your cost per hour? Add lost output, idle labour, scrap and expedited parts for one typical stop.</p>
          <Link to="/contact" className="btn btn-line mt-6 w-full">Check these numbers with us in a pilot <ArrowRight className="size-4" /></Link>
        </div>
      </div>
    </section>
  );
}

const INTEGRATIONS = [
  { icon: Radio, t: "Sensors and gateways", items: ["MQTT from existing plant gateways (the designed ingest path, via AWS IoT Core)", "OPC UA and Modbus TCP through a gateway that forwards to MQTT", "Wireless vibration and temperature sensors that publish over MQTT"] },
  { icon: Database, t: "Historians and files", items: ["CSV upload of past readings to set each machine's baseline", "Export from an existing historian as CSV for the pilot", "Direct historian connectors scoped with each pilot customer"] },
  { icon: Wrench, t: "CMMS and work orders", items: ["Work orders exported as CSV for any CMMS", "Webhook when an alert becomes a recommended work order", "Connectors for systems such as SAP PM or IBM Maximo built on request"] },
  { icon: FileSpreadsheet, t: "Asset list and history", items: ["Import the asset register: tags, types, lines and criticality", "Import past failures and work orders so forecasts start from your history", "Every import is checked for missing units, tags and timestamps"] },
];

/** What Veyroniq connects to. Production integrations are planned with pilot customers. */
export function Integrations() {
  return (
    <section id="integrations" className="border-y border-line bg-bg-2 py-24">
      <div className="wrap">
        <SectionHead eyebrow="Integrations" title="Works with the sensors and systems you already run."
          lede="No rip-and-replace. Veyroniq reads from your existing sensors and gateways and hands work back to your CMMS. These connections are being built with early-access customers, starting with the ones each pilot needs." />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {INTEGRATIONS.map(({ icon: I, t, items }) => (
            <div key={t} className="card p-6">
              <I className="size-5 text-cyan" aria-hidden="true" />
              <h3 className="mt-3 font-bold">{t}</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-faint">Status: in development. None of these connections is in production use yet; the live demo uses sample data.</p>
      </div>
    </section>
  );
}

const METRICS = [
  { icon: Timer, t: "Warning lead time", d: "Days between the first alert and the failure or the confirmed fault found on inspection." },
  { icon: BellOff, t: "False-alert rate", d: "Share of alerts dismissed by technicians as not a real fault. Every dismissal is recorded with a reason." },
  { icon: ThumbsUp, t: "Confirmed findings", d: "Alerts where the inspection found the fault Veyroniq described, such as bearing wear or misalignment." },
  { icon: TrendingDown, t: "Unplanned downtime", d: "Unplanned stop hours on the pilot line compared with the agreed baseline period before the pilot." },
];

/** How a pilot proves value: the measures agreed up front. */
export function PilotMetrics() {
  return (
    <section id="pilot" className="py-24">
      <div className="wrap">
        <SectionHead eyebrow="Proof, not promises" title="How we'll measure whether it works on your line."
          lede="Every early-access pilot starts with a baseline and four measures agreed in writing. You see them in a shared report, including the alerts that turned out to be wrong." />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {METRICS.map(({ icon: I, t, d }) => (
            <div key={t} className="rounded-2xl border border-line p-6">
              <I className="size-5 text-blue" aria-hidden="true" />
              <h3 className="mt-3 font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
        <ol className="mt-8 grid gap-3 text-sm md:grid-cols-3">
          {[["Weeks 1–2", "Connect one line, import the asset list and history, agree the baseline and measures."], ["Weeks 3–6", "Veyroniq learns each machine's normal; alerts are reviewed with your reliability engineer."], ["Weeks 7–12", "Alerts feed planned work; we report lead time, false alerts and downtime against the baseline."]].map(([w, d]) => (
            <li key={w} className="rounded-2xl border border-line bg-panel p-5"><p className="font-mono text-xs uppercase tracking-widest text-cyan">{w}</p><p className="mt-2 text-muted">{d}</p></li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-faint">No pilot results exist yet. When they do, we will publish them with the customer's permission, including these four measures.</p>
      </div>
    </section>
  );
}
