import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle, Check, Minus } from "lucide-react";
import { Features, HowItWorks } from "../components/sections/Story.jsx";
import { Showcase } from "../components/sections/Showcase.jsx";
import { Solutions, Pricing, AwsSection } from "../components/sections/Commercial.jsx";
import { Team, Faq, Contact } from "../components/sections/Company.jsx";
import { PageIntro, Comparison, AiUse, Safeguards, Roadmap, ClosingCta } from "../components/sections/Extra.jsx";
import { DowntimeCalculator, Integrations, PilotMetrics } from "../components/sections/Value.jsx";
import { SectionHead } from "../components/ui/primitives.jsx";
import { business, aws } from "../data/business.js";

const DemoLinks = () => (
  <div className="mt-8 flex flex-wrap gap-3">
    <Link to="/demo" className="btn btn-primary btn-lg"><PlayCircle className="size-4" />Explore the live demo</Link>
    <Link to="/contact" className="btn btn-line btn-lg">Request early access <ArrowRight className="size-4" /></Link>
  </div>
);

export function ProductPage() {
  return (
    <>
      <PageIntro eyebrow="Platform overview" title="One workflow from sensor signal to scheduled work order."
        lede="Veyroniq monitors every connected asset, detects abnormal behaviour, forecasts what it means, recommends the fix and measures the result. Monitoring, alerts, work orders, inspections and reports can be tried in the live demo today; detection and forecasting models are being built."><DemoLinks /></PageIntro>
      <Features />
      <Showcase />
      <Integrations />
      <Comparison />
      <ClosingCta />
    </>
  );
}

export function HowItWorksPage() {
  const detail = [
    ["What goes in", ["Vibration, temperature and pressure readings from existing sensors or gateways", "The asset list: tags, types, lines and criticality", "Maintenance history: past work orders, failures and inspections"]],
    ["What comes out", ["A health score for every asset, by line and site", "Alerts that show which signals changed and by how much", "A failure window with a confidence range for degrading parts", "A ranked recommendation: likely fault, checks, parts and duration"]],
    ["What your team does", ["Acknowledges or dismisses each alert, with a reason", "Turns a recommendation into a work order for a planned stop", "Records what was found, which improves the next forecast"]],
  ];
  return (
    <>
      <PageIntro eyebrow="How it works" title="Four steps from machine to decision."
        lede="Veyroniq learns what normal looks like for each machine, scores new readings against it, and turns meaningful changes into work your planners can schedule." />
      <HowItWorks />
      <section className="border-y border-line bg-bg-2 py-24">
        <div className="wrap grid gap-4 md:grid-cols-3">
          {detail.map(([t, items]) => (
            <div key={t} className="card p-6"><h2 className="text-lg font-bold">{t}</h2><ul className="mt-4 space-y-2.5 text-sm text-muted">{items.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{x}</li>)}</ul></div>
          ))}
        </div>
      </section>
      <AiUse />
      <PilotMetrics />
      <ClosingCta />
    </>
  );
}

export function SolutionsPage() {
  return (
    <>
      <PageIntro eyebrow="Solutions" title="Built for operations where downtime is expensive."
        lede="Maintenance and reliability teams in manufacturing, food processing, mining and oil & gas use Veyroniq to see which asset needs attention first and plan the work into scheduled stops." />
      <Solutions />
      <DowntimeCalculator />
      <ClosingCta />
    </>
  );
}

export function TechnologyPage() {
  const flow = [
    ["1. Ingest", "Plant gateways publish sensor readings over MQTT to AWS IoT Core. Each message carries the asset tag, timestamp, unit and source."],
    ["2. Store", "Recent readings go to Amazon Timestream for trend queries; full history and model training sets go to Amazon S3."],
    ["3. Score", "AWS Lambda validates each batch, flags gaps and stale sensors, and calls the anomaly models hosted on Amazon SageMaker."],
    ["4. Forecast and explain", "Degrading components get a failure window from SageMaker models. Amazon Bedrock writes a summary from those results and the asset's own records only."],
    ["5. Act", "Alerts, recommendations and work orders are stored in Amazon DynamoDB and served through Amazon API Gateway to the web app. Users sign in with Amazon Cognito."],
  ];
  const security = ["Encryption in transit (TLS) and at rest for all stored readings and records", "Each customer's data partitioned by organisation; no cross-customer model context", "Least-privilege IAM roles for every Lambda function", "API requests authorised with Cognito tokens and checked on the server", "Bedrock is called only with the customer's own data; it is not used to train models"];
  const built = [
    ["Built and available now", ["Marketing website and this architecture page", "Interactive demo workspace (runs in the browser on sample data)", "Asset, alert, work-order, inspection and report screens"]],
    ["Proposed, not yet deployed", aws.services.map((s) => s.name)],
  ];
  return (
    <>
      <PageIntro eyebrow="Technology" title="How We Use Amazon Web Services" lede={aws.intro} />
      <AwsSection />
      <Integrations />
      <section className="py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHead className="mb-8" eyebrow="Data flow" title="How a reading becomes a work order." />
            <ol className="space-y-3">{flow.map(([t, d]) => <li key={t} className="rounded-2xl border border-line p-5"><h3 className="font-bold">{t}</h3><p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p></li>)}</ol>
          </div>
          <div className="space-y-4">
            <div className="card p-6"><h3 className="text-lg font-bold">Access and encryption (as designed)</h3><ul className="mt-4 space-y-2.5 text-sm text-muted">{security.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{x}</li>)}</ul></div>
            {built.map(([t, items], i) => (
              <div key={t} className="card p-6"><h3 className="text-lg font-bold">{t}</h3><ul className="mt-4 space-y-2 text-sm text-muted">{items.map((x) => <li key={x} className="flex gap-2">{i === 0 ? <Check className="mt-0.5 size-4 shrink-0 text-ok" /> : <Minus className="mt-0.5 size-4 shrink-0 text-faint" />}{x}</li>)}</ul></div>
            ))}
            <p className="text-xs text-faint">Website hosting: {aws.stack.join(" · ")}. Using AWS services does not by itself make Veyroniq compliant with any regulation.</p>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}

export function SecurityPage() {
  const sections = [
    ["What the demo does with data", ["The live demo runs entirely in your browser on a fictional plant.", "Changes you make are stored in your browser's local storage only and never sent to a server.", "You can reset or clear the demo data at any time from Settings."]],
    ["How production will handle plant data", ["Sensor readings and records are stored on AWS, partitioned by customer organisation.", "Data is encrypted in transit and at rest.", "Hosting regions are agreed with each early-access customer."]],
    ["Access and roles", ["Users sign in with Amazon Cognito; there are no shared logins.", "Technicians, planners and managers each get only the actions their role needs.", "Roles are enforced on the server, not only in the interface."]],
    ["How the AI is constrained", ["Anomaly scores and failure windows come from models whose inputs are shown with every alert.", "The language model only summarises those results and lists the records it used.", "Missing readings are never filled in. Nothing is sent to a machine or scheduled automatically."]],
    ["Audit trail", ["Alerts, acknowledgements, work orders and changes to asset records are written to an activity log.", "Each entry records who acted and when."]],
    ["What isn't built yet", ["The production data pipeline, models, sign-in and server-side roles are proposed, not deployed.", "No certifications are claimed. We will not describe any as held until they are."]],
  ];
  return (
    <>
      <PageIntro eyebrow="Security" title="Security and safeguards" lede={`How ${business.name} is designed to protect plant data, keep people in control and keep every alert explainable, and what is and isn't built yet.`} />
      <section className="py-20">
        <div className="wrap grid gap-4 md:grid-cols-2">
          {sections.map(([t, items]) => <div key={t} className="card p-6"><h2 className="text-lg font-bold">{t}</h2><ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">{items.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{x}</li>)}</ul></div>)}
        </div>
      </section>
      <Safeguards link={false} />
      <ClosingCta />
    </>
  );
}

export function PricingPage() {
  return (
    <>
      <PageIntro eyebrow="Pricing" title="Simple plans, priced by the assets you monitor." lede="Proposed launch pricing in USD, excluding taxes. No payment is taken today. Every plan starts with an early-access conversation." />
      <Pricing />
      <DowntimeCalculator />
      <ClosingCta />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title={`About ${business.name}`}
        lede={`${business.name} was founded in ${business.facts.foundingYear.value} to give maintenance and reliability teams earlier, clearer warning of equipment failure, so repairs fit planned stops instead of interrupting production.`}>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-panel p-5"><p className="eyebrow">Mission</p><p className="mt-2 text-sm text-ink/90">Help every plant know which machine will fail, when, and what to fix first.</p></div>
          <div className="rounded-2xl border border-line bg-panel p-5"><p className="eyebrow">How we build</p><p className="mt-2 text-sm text-ink/90">With early-access maintenance teams, on their equipment, with every alert explainable.</p></div>
        </div>
      </PageIntro>
      <Team />
      <Roadmap />
      <ClosingCta />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <Contact asPage />
      <Faq />
    </>
  );
}
