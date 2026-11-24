import Home from "./pages/Home.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import { ProductPage, HowItWorksPage, SolutionsPage, TechnologyPage, SecurityPage, PricingPage, AboutPage, ContactPage } from "./pages/Marketing.jsx";

/** Public marketing pages. Each is prerendered to static HTML at build time. */
export const PAGES = {
  "/": Home,
  "/product": ProductPage,
  "/how-it-works": HowItWorksPage,
  "/solutions": SolutionsPage,
  "/technology": TechnologyPage,
  "/security": SecurityPage,
  "/pricing": PricingPage,
  "/about": AboutPage,
  "/contact": ContactPage,
  "/privacy": Privacy,
  "/terms": Terms,
};
