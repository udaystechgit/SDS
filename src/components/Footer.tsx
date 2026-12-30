import { Link } from "@tanstack/react-router";
import logo from "@/assets/brand/sds-logo-header.webp";
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_MAPS_URL,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_TEL,
} from "@/lib/company";

export function Footer() {
  return (
    <footer className="bg-[color:var(--navy)] text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-7 sm:px-8 md:grid-cols-[1fr_1fr_1.2fr] md:items-center">
        <div className="min-w-0">
          <Link to="/" className="inline-flex" aria-label="SDS Consulting Services home">
            <img src={logo} alt="SDS Consulting Services" width={1000} height={302} className="h-auto w-52 max-w-full rounded-sm object-contain object-left"/>
          </Link>
          <p className="mt-2 text-xs leading-relaxed text-white/80">Technology · Infrastructure · Staffing</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/85">
          <Link to="/about" className="hover:text-white hover:underline">About</Link>
          <Link to="/services" className="hover:text-white hover:underline">Services</Link>
          <Link to="/careers" className="hover:text-white hover:underline">Careers</Link>
          <Link to="/contact" className="hover:text-white hover:underline">Contact</Link>
        </nav>
        <address className="min-w-0 space-y-1 text-sm not-italic leading-relaxed text-white/85">
          <a href={COMPANY_MAPS_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-white hover:underline">{COMPANY_ADDRESS}</a>
          <a href={`mailto:${COMPANY_EMAIL}`} className="block break-all hover:text-white hover:underline">{COMPANY_EMAIL}</a>
          <a href={`tel:${COMPANY_PHONE_TEL}`} className="block hover:text-white hover:underline">{COMPANY_PHONE_DISPLAY}</a>
        </address>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs text-white/75 sm:px-8">
          <span>© {new Date().getFullYear()} SDS Consulting Services. All rights reserved.</span>
          <Link to="/privacy" className="hover:text-white hover:underline">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
