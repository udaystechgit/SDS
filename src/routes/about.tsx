import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { ArrowDown, ArrowUpRight, ArrowRight, Cpu, Network, Users, ShieldCheck, Handshake, Target, MapPin } from "lucide-react";
import { COMPANY_LEGAL_NAME } from "@/lib/company";
import { buildSeoMeta } from "@/lib/seo";
import heroPhoto from "@/assets/about-enterprise-team.webp";
import teamPhoto from "@/assets/technical-team.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: buildSeoMeta({
      title: "About SDS Consulting | Technology, Infrastructure & Technical Talent",
      description: "Meet SDS Consulting, a Wisconsin-based technology and workforce consulting company connecting enterprise IT, AI-ready data center infrastructure and specialized technical talent.",
      path: "/about",
    }),
  }),
  component: AboutPage,
});

const capabilities = [
  { title: "Technology", description: "Enterprise IT, cloud, DevOps, AI infrastructure and network systems.", Icon: Cpu, hash: "it-ai" as const },
  { title: "Infrastructure", description: "Data center deployment, structured cabling, rack and stack, power, cooling and operational support.", Icon: Network, hash: "data-center" as const },
  { title: "Talent", description: "Technical workforce solutions that align the right skills with the right project requirements.", Icon: Users, hash: "data-center" as const },
];

const principles = [
  { title: "Integrity", description: "Communicate honestly, set clear expectations and honor our commitments.", Icon: Handshake },
  { title: "Quality and safety", description: "Put attention to detail, safe working practices and technical discipline at the center of delivery.", Icon: ShieldCheck },
  { title: "Accountability", description: "Take ownership of our responsibilities and stay focused on the outcomes that matter to our clients.", Icon: Target },
  { title: "People first", description: "Build respectful relationships and create opportunities for professionals to grow.", Icon: Users },
];

const approach = [
  { title: "Understand", description: "Listen to the business objectives, technical requirements, scope and timeline." },
  { title: "Align", description: "Identify the skills, capabilities and support needed to meet the project requirements." },
  { title: "Deliver", description: "Coordinate the agreed work, communicate progress and support a clear path to completion." },
];

function AboutPage() {
  return (
    <SiteShell>
      <div className="bg-[#f4f7fa] text-[#06101c]">
        <section className="relative isolate overflow-hidden bg-[#06101c] text-white" aria-labelledby="about-hero-title">
          <div className="absolute inset-0 -z-20 lg:left-[28%]">
            <img src={heroPhoto} alt="" fetchPriority="high" decoding="async" className="size-full object-cover object-[65%_center]" />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#06101c_0%,rgba(6,16,28,.96)_25%,rgba(6,16,28,.60)_58%,rgba(6,16,28,.15)_100%)]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06101c]/80 via-transparent to-[#06101c]/20" />
          <div className="mx-auto flex min-h-[490px] max-w-[1600px] flex-col justify-center px-5 py-20 sm:px-8 lg:min-h-[600px] lg:px-12 lg:py-24">
            <div className="max-w-[780px]">
              <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#75d4ff]"><span className="h-px w-8 bg-[#35baff]" /> About SDS Consulting</p>
              <h1 id="about-hero-title" className="font-heading text-[clamp(2.65rem,5.8vw,6.2rem)] font-extrabold leading-[1.03] tracking-[-.055em]">The people behind <span className="text-[#75d4ff]">essential technology.</span></h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl">We bring technology, infrastructure and specialized talent together to help businesses build, operate and evolve with confidence.</p>
              <a href="#who-we-are" className="mt-8 inline-flex w-fit items-center gap-4 border-b border-[#75d4ff] pb-2 text-sm font-bold text-[#75d4ff] transition hover:text-white">Get to know us <ArrowDown size={18} /></a>
            </div>
          </div>
          <div className="border-t border-white/15 bg-[#06101c]/75">
            <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
              <span className="inline-flex items-center gap-2.5 text-sm text-slate-200"><MapPin size={19} className="text-[#75d4ff]" /> Based in Caledonia, Wisconsin, USA</span>
              <span className="text-sm font-semibold text-slate-200">Technology <span className="mx-2 text-[#75d4ff]">·</span> Infrastructure <span className="mx-2 text-[#75d4ff]">·</span> Talent</span>
            </div>
          </div>
        </section>

        <section id="who-we-are" className="scroll-mt-24" aria-labelledby="who-heading">
          <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-20 lg:px-12 lg:py-24">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#0b3d91]">Who we are</p>
              <h2 id="who-heading" className="font-heading text-[clamp(2.1rem,4.2vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-.045em]">More than technology. <span className="text-[#0b3d91]">A partner in execution.</span></h2>
            </div>
            <div className="space-y-6 lg:pt-9">
              <p className="text-lg leading-relaxed text-slate-800 sm:text-xl"><strong className="font-semibold text-[#06101c]">{COMPANY_LEGAL_NAME}</strong> is a Wisconsin-based consulting company focused on enterprise technology, data center infrastructure and specialized workforce solutions.</p>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">As digital infrastructure becomes more complex, organizations need both the right technology and the right people to implement it. SDS Consulting brings those needs together, connecting technical professionals and infrastructure capabilities with the requirements of each project.</p>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">From AI-ready data center environments to enterprise IT and network operations, our focus is practical support, clear communication and responsible execution. We approach each engagement with an understanding of the business objectives, technical environment and workforce needs.</p>
              <Link to="/services" className="inline-flex items-center gap-4 border-b border-[#0b3d91] pb-2 text-sm font-bold text-[#0b3d91] hover:text-[#06101c]">Explore our capabilities <ArrowUpRight size={18} /></Link>
            </div>
          </div>
        </section>

        <section className="bg-[#06101c] text-white" aria-labelledby="mission-heading">
          <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[.95fr_1.05fr]">
            <div className="relative min-h-[330px] overflow-hidden sm:min-h-[440px] lg:min-h-[560px]">
              <img src={teamPhoto} alt="Illustrative data center technicians reviewing equipment together" loading="lazy" className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#06101c]/20" />
            </div>
            <div className="flex flex-col justify-center px-5 py-14 sm:px-12 lg:p-16 xl:p-20">
              <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-[#75d4ff]">Our purpose</p>
              <h2 id="mission-heading" className="font-heading text-[clamp(2rem,3vw,3.7rem)] font-bold leading-[1.1] tracking-[-.04em]">Building confidence in every connection.</h2>
              <div className="mt-9 border-t border-white/20 pt-6">
                <h3 className="font-heading text-lg font-bold text-[#75d4ff]">Our mission</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-200">To help organizations achieve their technology and infrastructure goals by connecting them with skilled professionals, dependable support and solutions aligned with their business needs.</p>
              </div>
              <div className="mt-7 border-t border-white/20 pt-6">
                <h3 className="font-heading text-lg font-bold text-[#75d4ff]">Our vision</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-200">To become a trusted partner for enterprises building the next generation of digital infrastructure, while creating meaningful opportunities for the people who power that progress.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="capabilities-heading">
          <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#0b3d91]">What we bring together</p>
              <h2 id="capabilities-heading" className="font-heading text-[clamp(2rem,4vw,4rem)] font-extrabold leading-[1.06] tracking-[-.045em]">Three capabilities. One connected approach.</h2>
            </div>
            <div className="mt-10 grid border-t border-slate-200 md:grid-cols-3">
              {capabilities.map(({ title, description, Icon, hash }) => (
                <Link key={title} to="/services" hash={hash} className="group flex flex-col border-b border-slate-200 py-8 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 lg:px-10">
                  <Icon size={34} strokeWidth={1.5} className="text-[#0b3d91]" />
                  <h3 className="mt-6 font-heading text-2xl font-bold">{title}</h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600">{description}</p>
                  <span className="mt-6 flex items-center gap-3 text-sm font-bold text-[#0b3d91]">Learn more <ArrowUpRight size={17} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#e7eef5]" aria-labelledby="approach-heading">
          <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-24">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#0b3d91]">How we work</p>
              <h2 id="approach-heading" className="font-heading text-[clamp(2rem,4vw,4rem)] font-extrabold leading-[1.06] tracking-[-.045em]">Clarity from the first conversation.</h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">Every engagement starts with your objectives, not a predetermined solution.</p>
            </div>
            <ol className="border-t border-slate-300">
              {approach.map(({ title, description }, i) => (
                <li key={title} className="grid grid-cols-[44px_1fr] gap-4 border-b border-slate-300 py-6 sm:grid-cols-[64px_1fr] sm:gap-6">
                  <span className="pt-1 font-heading text-sm font-bold text-[#0b3d91]">0{i + 1}</span>
                  <div><h3 className="font-heading text-xl font-bold sm:text-2xl">{title}</h3><p className="mt-2 text-base leading-relaxed text-slate-600">{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="values-heading">
          <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#0b3d91]">Our values</p>
            <h2 id="values-heading" className="font-heading text-[clamp(2rem,4vw,4rem)] font-extrabold leading-[1.06] tracking-[-.045em]">What we stand for.</h2>
            <div className="mt-10 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 xl:grid-cols-4">
              {principles.map(({ title, description, Icon }) => (
                <article key={title} className="bg-white p-7 sm:p-9">
                  <Icon className="size-8 text-[#0b3d91]" strokeWidth={1.5} />
                  <h3 className="mt-6 font-heading text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0b3d91] text-white" aria-labelledby="about-cta-heading">
          <div className="mx-auto grid max-w-[1600px] items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-12 lg:py-20">
            <div>
              <h2 id="about-cta-heading" className="font-heading text-[clamp(2rem,4vw,4rem)] font-bold leading-tight tracking-[-.04em]">Let's build what comes next.</h2>
              <p className="mt-4 max-w-2xl text-base text-sky-100 sm:text-lg">Whether you need technical expertise for a project or are looking for your next career opportunity, we would like to hear from you.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-6 bg-white px-6 py-4 text-sm font-bold text-[#0b3d91] transition hover:bg-sky-100">Connect with us <ArrowUpRight size={19} /></Link>
              <Link to="/careers" className="inline-flex items-center gap-4 border border-white/60 px-6 py-4 text-sm font-bold transition hover:bg-white/10">Explore careers <ArrowRight size={18} /></Link>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
