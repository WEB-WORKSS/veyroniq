import { business } from "../data/business.js";

const n = business.name;
export const routeMeta = {
  "/": { title: `${n} | Predictive maintenance for industrial equipment`, description: "Veyroniq is predictive maintenance software that reads vibration, temperature, pressure and maintenance history to flag abnormal machine behaviour, estimate failure windows and rank what to fix first." },
  "/product": { title: `Platform overview | ${n}`, description: "Machine health monitoring, anomaly detection, failure-window forecasting, maintenance recommendations and downtime analytics in one workflow." },
  "/how-it-works": { title: `How it works | ${n}`, description: "How Veyroniq turns vibration, temperature and pressure readings into ranked, explainable maintenance work in four steps." },
  "/solutions": { title: `Solutions for manufacturing, food, mining and oil & gas | ${n}`, description: "How maintenance and reliability teams in manufacturing, food processing, mining and oil & gas use Veyroniq to plan repairs into scheduled stops." },
  "/technology": { title: `How we use Amazon Web Services | ${n}`, description: "Veyroniq's proposed AWS architecture: AWS IoT Core, Amazon Timestream, Amazon S3, AWS Lambda, Amazon SageMaker, Amazon Bedrock, Amazon DynamoDB, API Gateway and Cognito." },
  "/security": { title: `Security and safeguards | ${n}`, description: "How Veyroniq is designed to protect plant data, keep people in control of maintenance decisions and keep every alert explainable." },
  "/pricing": { title: `Pricing | ${n}`, description: "Proposed Veyroniq launch pricing, by the number of monitored assets. Plans start with an early-access conversation." },
  "/about": { title: `About and team | ${n}`, description: "Veyroniq was founded in 2026 to give maintenance teams earlier, clearer warning of equipment failure. Meet the founder and see the roadmap." },
  "/contact": { title: `Request early access | ${n}`, description: "Request early access to Veyroniq, ask about pricing or tell us which equipment failures cost you the most." },
  "/demo": { title: `Live demo | ${n}`, description: "Try the Veyroniq maintenance workspace on a fictional sample plant. Runs in your browser; nothing is sent to a server." },
  "/privacy": { title: `Privacy Policy | ${n}`, description: "How Veyroniq collects, uses, stores and protects personal information on veyroniq.site." },
  "/terms": { title: `Terms of Service | ${n}`, description: "The terms that apply when you use veyroniq.site and the Veyroniq live demo." },
};

/** Routes prerendered with full page content. /demo is client-rendered but gets its own head tags. */
export const publicRoutes = ["/", "/product", "/how-it-works", "/solutions", "/technology", "/security", "/pricing", "/about", "/contact", "/privacy", "/terms"];

export function metaFor(path) {
  return routeMeta[path] || { title: `Page not found | ${n}`, description: "This page doesn't exist.", noindex: true };
}

export function headTags(path) {
  const m = metaFor(path);
  const url = `${business.url}${path === "/" ? "/" : path}`;
  const e = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return [
    `<title>${e(m.title)}</title>`,
    `<meta name="description" content="${e(m.description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${e(m.title)}">`,
    `<meta property="og:description" content="${e(m.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta name="twitter:title" content="${e(m.title)}">`,
    `<meta name="twitter:description" content="${e(m.description)}">`,
    m.noindex ? `<meta name="robots" content="noindex, nofollow">` : `<meta name="robots" content="index, follow">`,
  ].join("\n");
}
