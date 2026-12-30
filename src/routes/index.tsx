import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { ArrowDown, ArrowRight, ArrowUpRight, Cpu, Network, Users } from "lucide-react";
import { buildSeoMeta } from "@/lib/seo";
import hero from "@/assets/hero-enterprise-v3.webp";
import team from "@/assets/technical-team.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: buildSeoMeta({
      title: "SDS Consulting Services | AI Data Center Staffing & Infrastructure Experts",
      description: "SDS Consulting Services provides AI data center staffing, infrastructure deployment, cloud support, network cabling, power and cooling, and 24/7 monitoring for enterprise clients.",
      path: "/",
    }),
  }),
  component: Index,
});

const capabilities = [
  { title: "AI & Enterprise IT", description: "AI infrastructure, cloud, DevOps and network systems.", hash: "it-ai" as const, Icon: Cpu, image: "/media/service-1.webp" },
  { title: "Data Center Infrastructure", description: "Rack & stack, fiber, power, cooling and operational support.", hash: "data-center" as const, Icon: Network, image: "/media/service-5.webp" },
  { title: "Technical Workforce", description: "Specialized talent for complex infrastructure projects.", hash: "data-center" as const, Icon: Users, image: "/media/service-4.webp" },
];

function Index() {
  return (
    <SiteShell>
      <div className="bg-[#06101c] text-white">
        <section className="relative isolate overflow-hidden pt-[72px] lg:pt-[88px]" aria-labelledby="hero-heading">
          <div className="absolute inset-0 -z-20">
            <img src={hero} alt="" fetchPriority="high" decoding="async" className="h-full w-full object-cover object-[65%_center] motion-safe:animate-[sdsHeroIn_1.2s_ease-out_both]" />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#06101c_0%,rgba(6,16,28,.91)_27%,rgba(6,16,28,.50)_58%,rgba(6,16,28,.06)_100%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#06101c_0%,transparent_30%,transparent_90%,rgba(6,16,28,.35)_100%)]" />
          <div className="relative mx-auto flex min-h-[560px] max-w-[1600px] flex-col justify-center px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:min-h-[min(70svh,760px)] lg:px-12 lg:pb-16 lg:pt-20">
            <div className="max-w-[860px] motion-safe:animate-[fadeUp_.65s_ease-out_both]">
              <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.19em] text-[#82d5ff] sm:text-xs sm:tracking-[0.25em]"><span className="h-px w-9 bg-[#39b9ff]" /> Technology. Infrastructure. Talent.</p>
              <h1 id="hero-heading" className="font-heading text-[clamp(2.65rem,6.4vw,7rem)] font-extrabold leading-[0.98] tracking-[-0.062em] text-white">
                Building what<br className="hidden sm:block" /> <span className="text-[#75d4ff]">powers tomorrow.</span>
              </h1>
              <p className="mt-7 max-w-[525px] text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl">AI-ready infrastructure, enterprise technology and specialized technical talent. One partner for the systems your business depends on.</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/services" className="inline-flex min-h-14 items-center justify-center gap-8 bg-[#35baff] px-6 py-3.5 text-sm font-extrabold text-[#06101c] transition hover:bg-[#a5e4ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore our expertise <ArrowUpRight size={20} /></Link>
                <Link to="/contact" className="inline-flex min-h-14 items-center justify-center gap-4 border border-white/40 bg-[#06101c]/40 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white hover:bg-white/10">Talk to SDS <ArrowRight size={18} /></Link>
              </div>
            </div>
            <a href="#expertise" aria-label="Scroll to our capabilities" className="absolute bottom-8 right-12 hidden items-center gap-3 text-[11px] font-semibold uppercase tracking-widest text-white/80 transition hover:text-white lg:flex"><span>Discover SDS</span><span className="grid size-11 place-items-center rounded-full border border-white/40"><ArrowDown size={18} /></span></a>
          </div>
          <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 border-t border-white/15 px-5 sm:grid-cols-3 sm:px-8 lg:px-12">
            {capabilities.map(({ title, hash, Icon }) => (
              <Link key={title} to="/services" hash={hash} className="group flex min-h-[76px] items-center gap-4 border-b border-white/15 py-4 sm:border-b-0 sm:border-r sm:px-4 sm:last:border-r-0 sm:first:pl-0 lg:min-h-[104px] lg:px-7">
                <Icon className="size-6 shrink-0 text-[#75d4ff] lg:size-8" strokeWidth={1.6} />
                <span className="flex-1 font-heading text-sm font-semibold sm:text-base lg:text-lg">{title}</span>
                <ArrowUpRight className="size-4 shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#75d4ff]" />
              </Link>
            ))}
          </div>
        </section>

        <section id="expertise" className="scroll-mt-24 bg-[#f4f7fa] text-[#06101c]" aria-labelledby="expertise-heading">
          <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-3xl">
                <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#0b3d91]">Our capabilities</p>
                <h2 id="expertise-heading" className="font-heading text-[clamp(2rem,4.3vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-.045em]">Technology meets <span className="text-[#0b3d91]">execution.</span></h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-slate-600">From the people on the floor to the systems powering enterprise operations.</p>
            </div>
            <div className="grid gap-3 lg:grid-cols-[1.12fr_.88fr] lg:grid-rows-2">
              {capabilities.map((item, i) => (
                <Link key={item.title} to="/services" hash={item.hash} className={`group relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden bg-[#071827] p-7 text-white sm:min-h-[290px] sm:p-9 ${i === 0 ? "lg:row-span-2 lg:min-h-[610px]" : ""}`}>
                  <img src={i === 0 ? "/media/service-0.webp" : item.image} loading="lazy" alt="" className="absolute inset-0 -z-20 size-full object-cover transition duration-700 motion-safe:group-hover:scale-105" />
                  <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(3,13,24,.96)_0%,rgba(3,13,24,.65)_40%,rgba(3,13,24,.05)_100%)]" />
                  <div className="relative flex items-end justify-between gap-4">
                    <div>
                      <item.Icon className="mb-4 size-7 text-[#75d4ff]" strokeWidth={1.5} />
                      <h3 className="font-heading text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{item.title}</h3>
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-200 sm:text-base">{item.description}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/50 transition group-hover:border-[#75d4ff] group-hover:bg-[#75d4ff] group-hover:text-[#06101c]"><ArrowUpRight size={21} /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative bg-[#06101c]" aria-labelledby="about-heading">
          <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative min-h-[330px] overflow-hidden sm:min-h-[420px] lg:min-h-[530px]">
              <img src={team} alt="Illustrative data center technicians reviewing equipment" loading="lazy" className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#06101c]/15" />
            </div>
            <div className="flex flex-col justify-center px-5 py-16 sm:px-12 lg:p-16 xl:p-24">
              <p className="mb-5 font-heading text-xs font-semibold uppercase tracking-[.22em] text-[#75d4ff]">About SDS</p>
              <h2 id="about-heading" className="font-heading text-[clamp(2.2rem,4vw,4.1rem)] font-bold leading-[1.07] tracking-[-.045em]">The human side of <span className="text-[#75d4ff]">high technology.</span></h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 lg:text-lg">We connect technical expertise with the infrastructure that keeps enterprises moving, from deployment to ongoing operations.</p>
              <Link to="/about" className="mt-8 inline-flex w-fit items-center gap-6 border-b border-[#75d4ff] pb-2 text-sm font-bold text-[#75d4ff] transition hover:text-white">Discover our approach <ArrowUpRight size={19} /></Link>
            </div>
          </div>
        </section>
        <section className="bg-[#0b3d91]">
          <div className="mx-auto grid max-w-[1600px] gap-0 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
            <div className="py-14 lg:py-20 lg:pr-12">
              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Ready to build?</h2>
              <p className="mt-3 max-w-md text-sky-100">Find the technology and technical workforce support your next project needs.</p>
              <Link to="/contact" className="mt-7 inline-flex items-center gap-6 bg-white px-5 py-3.5 text-sm font-bold text-[#0b3d91] transition hover:bg-sky-100">Partner with SDS <ArrowUpRight size={18} /></Link>
            </div>
            <div className="border-t border-white/25 py-14 lg:border-l lg:border-t-0 lg:py-20 lg:pl-12">
              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Ready for what's next?</h2>
              <p className="mt-3 max-w-md text-sky-100">Explore technical careers at the intersection of infrastructure and innovation.</p>
              <Link to="/careers" className="mt-7 inline-flex items-center gap-6 border border-white/60 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Explore careers <ArrowUpRight size={18} /></Link>
            </div>
          </div>
        </section>
      </div>
      <style>{`@keyframes sdsHeroIn { from { opacity: .65; transform: scale(1.035); } to {opacity: 1; transform: scale(1); } }`}</style>
    </SiteShell>
  );
}
