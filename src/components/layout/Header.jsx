import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, PlayCircle } from "lucide-react";
import { Logo } from "../ui/Logo.jsx";
import { cn } from "../../lib/utils.js";

export const NAV = [
  ["Product", "/product"], ["How It Works", "/how-it-works"], ["Solutions", "/solutions"], ["Technology", "/technology"],
  ["Security", "/security"], ["Pricing", "/pricing"], ["Team", "/about"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  useEffect(() => { const f = () => setScrolled(window.scrollY > 8); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { setOpen(false); }, [loc.pathname, loc.hash]);

  const linkCls = ({ isActive }) => cn("rounded-lg px-2.5 py-2 text-[0.88rem] transition hover:text-ink", isActive ? "text-ink" : "text-muted");

  return (
    <header className={cn("sticky top-0 z-50 border-b transition-colors", scrolled || open ? "border-line bg-bg/85 backdrop-blur-xl" : "border-transparent bg-transparent")}>
      <div className="wrap flex h-16 items-center gap-6">
        <Logo />
        <nav aria-label="Primary" className="ml-2 hidden items-center gap-0.5 xl:flex">
          {NAV.map(([l, h]) => <NavLink key={l} to={h} className={linkCls}>{l}</NavLink>)}
        </nav>
        <div className="ml-auto hidden items-center gap-2 xl:flex">
          <Link to="/demo" className="btn btn-ghost"><PlayCircle className="size-4" />Live demo</Link>
          <Link to="/contact" className="btn btn-primary">Request early access</Link>
        </div>
        <button className="btn btn-line ml-auto p-2 xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap flex flex-col gap-1 border-t border-line pb-5 pt-3 xl:hidden">
          {NAV.map(([l, h]) => <Link key={l} to={h} className="rounded-lg px-2 py-2.5 text-base text-ink hover:bg-panel">{l}</Link>)}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link to="/demo" className="btn btn-line"><PlayCircle className="size-4" />Live demo</Link>
            <Link to="/contact" className="btn btn-primary">Request early access</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
