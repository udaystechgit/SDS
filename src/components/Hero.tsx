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
    <section className="bg-[#081b32] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Enterprise infrastructure & workforce solutions</p>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Engineering infrastructure.<br/><span className="text-sky-300">Empowering talent.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">SDS Consulting Services connects skilled technical professionals with AI infrastructure, data center operations and enterprise technology projects.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Discuss your project <ArrowRight className="h-4 w-4"/></Link>
            <Link to="/services" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-400 px-6 py-3 font-semibold text-white hover:bg-white/10">Explore services</Link>
            <Link to="/careers" className="inline-flex min-h-12 items-center justify-center px-3 py-3 font-semibold text-sky-200 hover:text-white">View careers</Link>
          </div>
        </div>
        <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-slate-800">
          <img src={heroFallback} alt="Data center infrastructure" className="aspect-[4/3] w-full object-cover" fetchPriority="high"/>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081b32] to-transparent p-5 pt-16"><p className="text-sm font-semibold">Technology. Infrastructure. People.</p></div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {capabilities.map(({label,icon:Icon})=><div key={label} className="flex min-w-0 items-center gap-3 text-sm font-medium"><Icon className="h-5 w-5 shrink-0 text-sky-300"/><span>{label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
