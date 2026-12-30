import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL } from "@/lib/company";
import { BrandWordmark } from "./BrandWordmark";
import { ArrowUpRight } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar({ immersive = false }: { immersive?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={immersive ? "fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#06101c]/90 text-white backdrop-blur-xl" : "fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#06101c] text-white shadow-sm"}
    >
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-3 px-5 sm:px-8 lg:h-[88px] lg:px-12">
        <Link to="/" aria-label="SDS Consulting Services home" onClick={() => setOpen(false)} className="flex min-w-0 items-center focus-visible:outline-2 focus-visible:outline-sky-300"><BrandWordmark /></Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-2 xl:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-sky-300" }}
              className="px-3 py-3 text-sm font-medium text-slate-200 transition-colors hover:text-sky-300"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${COMPANY_PHONE_TEL}`}
            className="ml-2 inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-slate-200 transition-colors hover:text-sky-300"
          >
            <Phone className="h-4 w-4" />
            {COMPANY_PHONE_DISPLAY}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-5 bg-[#1da1f2] px-5 py-3.5 text-sm font-bold text-[#06101c] transition-colors hover:bg-[#7dd3fc]"
          >
            Get a Quote <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>

        <button
          aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-navigation"
          className="xl:hidden shrink-0 p-2 rounded-md hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-navigation" className="xl:hidden max-h-[calc(100dvh-72px)] overflow-y-auto bg-white text-slate-900 border-t border-border">
          <div className="px-4 py-3 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-[color:var(--brand-deep)] bg-secondary" }}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-secondary"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 text-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-brand"
            >
              Get a Quote
            </Link>
            <a
              href={`tel:${COMPANY_PHONE_TEL}`}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[color:var(--brand-deep)] border border-border bg-white"
            >
              <Phone className="h-4 w-4" />
              {COMPANY_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
