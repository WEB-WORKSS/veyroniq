import { Hero } from "../components/sections/Hero.jsx";
import { Highlights, Problem, Features, HowItWorks } from "../components/sections/Story.jsx";
import { Showcase } from "../components/sections/Showcase.jsx";
import { Solutions, Pricing, AwsSection } from "../components/sections/Commercial.jsx";
import { Team, Faq } from "../components/sections/Company.jsx";
import { Comparison, AiUse, Safeguards, Roadmap, ClosingCta } from "../components/sections/Extra.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <Problem />
      <Features />
      <HowItWorks />
      <Showcase />
      <Solutions />
      <Comparison />
      <AiUse />
      <Safeguards />
      <AwsSection />
      <Roadmap />
      <Pricing />
      <Team />
      <Faq />
      <ClosingCta />
    </>
  );
}
