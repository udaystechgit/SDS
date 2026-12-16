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
    <section className="relative isolate overflow-hidden bg-[#081b32] text-white">
      <img src={heroFallback} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" fetchPriority="high"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06152b] via-[#06152b]/90 to-[#06152b]/40"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06152b] via-transparent to-[#06152b]/20"/>
      <div className="mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-20 sm:px-6 md:py-28 lg:min-h-[660px] lg:px-8">
        <div className="min-w-0 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Enterprise infrastructure & workforce solutions</p>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">Building the infrastructure<br className="hidden lg:block"/> <span className="text-sky-300">of tomorrow.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">SDS Consulting Services connects skilled technical professionals with AI infrastructure, data center operations and enterprise technology projects.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Partner with us <ArrowRight className="h-4 w-4"/></Link>
            <Link to="/services" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-400 px-6 py-3 font-semibold text-white hover:bg-white/10">Explore services</Link>
            <Link to="/careers" className="inline-flex min-h-12 items-center justify-center px-3 py-3 font-semibold text-sky-200 hover:text-white">View careers</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 bg-[#06152b]/90">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {capabilities.map(({label,icon:Icon})=><div key={label} className="flex min-w-0 items-center gap-3 text-sm font-medium"><Icon className="h-5 w-5 shrink-0 text-sky-300"/><span>{label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
