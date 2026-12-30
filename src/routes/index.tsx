import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { buildSeoMeta } from "@/lib/seo";
import hero from "@/assets/hero-data-center.webp";
import team from "@/assets/technical-team.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: buildSeoMeta({
      title: "SDS Consulting Services | AI Data Center Staffing & Infrastructure Experts",
      description:
        "SDS Consulting Services provides AI data center staffing, infrastructure deployment, cloud support, network cabling, power and cooling, and 24/7 monitoring for enterprise clients.",
      path: "/",
    }),
  }),
  component: Index,
});


const domains = [
 { n:"01", title:"AI & enterprise technology", desc:"AI infrastructure deployment, cloud, DevOps, network systems and monitoring.", hash:"it-ai" as const },
 { n:"02", title:"Data center infrastructure", desc:"Rack and stack, structured cabling, power, cooling and remote hands.", hash:"data-center" as const },
 { n:"03", title:"Specialized technical talent", desc:"Technical workforce solutions aligned with enterprise project requirements.", hash:"data-center" as const }
];
function Index() {
 return <SiteShell>
 <div className="bg-[#07101f] text-white">
 <section className="relative isolate flex min-h-[min(100svh,960px)] items-end overflow-hidden">
 <img src={hero} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center]"/>
 <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#050b16]/95 via-[#050b16]/65 to-[#050b16]/15"/>
 <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07101f] via-transparent to-[#07101f]/40"/>
 <div className="mx-auto w-full max-w-[1600px] px-6 pb-16 pt-36 sm:px-12 lg:px-20 lg:pb-24">
 <p className="mb-7 text-xs font-semibold uppercase tracking-[.28em] text-sky-300">SDS / Technology · Infrastructure · Talent</p>
 <h1 className="max-w-5xl font-serif text-[clamp(2.75rem,7.5vw,8rem)] font-normal leading-[.99] tracking-tight">Infrastructure for<br/>a world in motion.</h1>
 <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-white/25 pt-7">
 <p className="max-w-lg text-lg leading-relaxed text-slate-200">Connecting enterprise technology, critical data center infrastructure and the people who make it possible.</p>
 <Link to="/contact" className="inline-flex items-center gap-8 rounded-sm bg-white px-7 py-4 font-semibold text-slate-950">Start a conversation <ArrowUpRight size={20}/></Link>
 <a href="#expertise" className="inline-flex items-center gap-3 text-sm text-white">Discover SDS <ArrowDown size={18}/></a>
 </div></div></section>
 <section id="expertise" className="mx-auto max-w-[1600px] px-6 py-20 sm:px-12 lg:px-20 lg:py-32">
 <p className="text-xs uppercase tracking-[.25em] text-sky-300">Our expertise</p>
 <h2 className="mt-6 max-w-4xl font-serif text-5xl font-normal leading-tight lg:text-7xl">Every layer of the modern data center.</h2>
 <div className="mt-14 border-t border-white/20">{domains.map(d=><Link key={d.n} to="/services" hash={d.hash} className="group grid items-center gap-5 border-b border-white/20 py-9 transition-colors hover:bg-white/5 md:grid-cols-[70px_1fr_1fr_40px]"><span className="text-sm text-sky-300">{d.n}</span><h3 className="text-2xl font-medium lg:text-4xl">{d.title}</h3><p className="max-w-sm text-slate-300">{d.desc}</p><ArrowUpRight className="text-sky-300 transition-transform motion-safe:group-hover:translate-x-1"/></Link>)}</div>
 </section>
 <section className="grid bg-[#e9edf3] text-[#07101f] lg:grid-cols-2">
 <img src={team} alt="Illustrative data center technicians reviewing equipment" loading="lazy" className="h-full min-h-64 w-full object-cover"/>
 <div className="px-6 py-16 sm:px-12 lg:p-20"><p className="text-xs font-semibold uppercase tracking-widest text-blue-800">About SDS</p><h2 className="mt-6 font-serif text-5xl font-normal lg:text-6xl">Technology is built by people.</h2><p className="mt-7 max-w-lg text-lg leading-relaxed text-slate-700">We connect technical staffing and infrastructure services to support enterprise projects, from deployment to ongoing operations.</p><Link to="/about" className="mt-9 inline-flex items-center gap-4 border-b border-blue-800 pb-2 font-semibold text-blue-800">Discover our approach <ArrowUpRight size={18}/></Link></div>
 </section>
 <section className="mx-auto grid max-w-[1600px] gap-12 px-6 py-20 sm:px-12 lg:grid-cols-2 lg:px-20 lg:py-28">
 <div><p className="text-xs uppercase tracking-widest text-sky-300">For businesses</p><h2 className="mt-5 font-serif text-4xl lg:text-5xl">Build what comes next.</h2><Link to="/contact" className="mt-7 inline-flex items-center gap-3 border-b border-white/40 pb-2">Partner with SDS <ArrowUpRight size={18}/></Link></div>
 <div className="border-t border-white/20 pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"><p className="text-xs uppercase tracking-widest text-sky-300">For professionals</p><h2 className="mt-5 font-serif text-4xl lg:text-5xl">Make your next move.</h2><Link to="/careers" className="mt-7 inline-flex items-center gap-3 border-b border-white/40 pb-2">Explore careers <ArrowUpRight size={18}/></Link></div>
 </section></div></SiteShell>;
}
