import { Link } from "@tanstack/react-router";
import { ArrowRight, BriefcaseBusiness, Cpu, Server, ShieldCheck } from "lucide-react";
import heroFallback from "@/assets/hero-fallback.jpg";

const capabilities = [
  { label: "AI Infrastructure", icon: Cpu },
  { label: "Data Center Operations", icon: Server },
  { label: "Enterprise Workforce", icon: BriefcaseBusiness },
  { label: "Safety & Reliability", icon: ShieldCheck },
];

export function Hero() {
  return (
    <section>
      <div className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[color:var(--navy)] text-white lg:min-h-[min(780px,82svh)]">
        <img src={heroFallback} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center"/>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080f1d]/95 via-[#080f1d]/80 to-[#102b55]/20"/>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080f1d]/45 to-transparent"/>
        <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">Technology · Infrastructure · Talent</p>
          <h1 className="max-w-4xl font-serif text-5xl font-normal leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">Powering the Infrastructure of Tomorrow.</h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">AI infrastructure, IT consulting and specialized technical talent — connected through one enterprise partner.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-100">Partner With Us <ArrowRight className="h-4 w-4"/></Link>
            <Link to="/services" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/70 bg-black/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15">Explore Services</Link>
          </div>
          <Link to="/careers" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline">Explore career opportunities <ArrowRight className="h-4 w-4"/></Link>
        </div>
      </div>
      <div className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-7 sm:px-8 lg:grid-cols-4">
          {capabilities.map(({label,icon:Icon})=><div key={label} className="flex min-w-0 items-center gap-3 text-sm font-semibold text-slate-800"><Icon className="h-5 w-5 shrink-0 text-[color:var(--brand-deep)]"/><span>{label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
