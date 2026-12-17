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
    <section className="bg-white text-slate-900">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-16">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-blue-800"><span className="h-0.5 w-8 shrink-0 bg-blue-600"/> Technology • Infrastructure • Talent</p>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-[color:var(--brand-deep)] sm:text-5xl xl:text-6xl">Technology meets talent. <span className="text-blue-700">Infrastructure moves forward.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">AI data center infrastructure, IT consulting and technical staffing — connected through one enterprise partner.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[color:var(--brand-deep)] px-6 py-3 font-semibold text-white hover:bg-blue-800">Partner with us <ArrowRight className="h-4 w-4"/></Link>
            <Link to="/services" className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 px-6 py-3 font-semibold text-slate-900 hover:bg-slate-100">Explore services</Link>
          </div>
          <Link to="/careers" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:underline">Looking for your next opportunity? View careers <ArrowRight className="h-4 w-4 shrink-0"/></Link>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-3">
          <div className="col-span-2 overflow-hidden rounded-xl bg-[color:var(--navy)]">
          <img src={heroFallback} alt="AI data center infrastructure" className="aspect-[16/10] w-full object-cover" fetchPriority="high"/>
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-white"><span className="text-sm font-semibold">Infrastructure built around people</span><span className="text-xs text-sky-200">SDS Consulting Services</span></div>
          </div>
          <Link to="/services" hash="data-center" className="flex min-h-28 flex-col justify-between rounded-xl bg-[color:var(--navy)] p-4 text-white sm:p-5"><Server className="h-6 w-6"/><span className="flex items-center justify-between gap-2 text-sm font-semibold">Infrastructure <ArrowRight className="h-4 w-4 shrink-0"/></span></Link>
          <Link to="/careers" className="flex min-h-28 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 text-[color:var(--brand-deep)] sm:p-5"><BriefcaseBusiness className="h-6 w-6"/><span className="flex items-center justify-between gap-2 text-sm font-semibold">Explore careers <ArrowRight className="h-4 w-4 shrink-0"/></span></Link>
        </div>
      </div>
      <div className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-7 sm:px-8 lg:grid-cols-4">
          {capabilities.map(({label,icon:Icon})=><div key={label} className="flex min-w-0 items-center gap-3 text-sm font-semibold text-slate-800"><Icon className="h-5 w-5 shrink-0 text-blue-700"/><span>{label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
