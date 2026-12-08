import { Hero } from "../components/sections/Hero.jsx";
import { Highlights, Problem, Features, HowItWorks } from "../components/sections/Story.jsx";
import { Showcase } from "../components/sections/Showcase.jsx";
import { Solutions, Pricing, AwsSection } from "../components/sections/Commercial.jsx";
import { Team, Faq } from "../components/sections/Company.jsx";
import { DowntimeCalculator, Integrations, PilotMetrics } from "../components/sections/Value.jsx";
import { Comparison, AiUse, Safeguards, Roadmap, ClosingCta } from "../components/sections/Extra.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <Problem />
      <DowntimeCalculator />
      <Features />
      <HowItWorks />
      <Integrations />
      <Showcase />
      <Solutions />
      <Comparison />
      <AiUse />
      <Safeguards />
      <PilotMetrics />
      <AwsSection />
      <Roadmap />
      <Pricing />
      <Team />
      <Faq />
      <ClosingCta />
    </>
  );
}
