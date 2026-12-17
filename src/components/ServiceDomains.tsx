import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cpu,
  Cloud,
  Network,
  Activity,
  Wrench,
  Cable,
  Snowflake,
  ServerCog,
  HardHat,
} from "lucide-react";

const itServices = [
  {
    icon: Cpu,
    title: "AI Infrastructure Deployment",
    text: "GPU clusters, model serving, MLOps pipelines.",
  },
  { icon: Cloud, title: "Cloud & DevOps", text: "AWS, Azure, GCP. CI/CD, Kubernetes, IaC." },
  { icon: Network, title: "Network Systems", text: "Spine-leaf design, SDN, secure connectivity." },
  {
    icon: Activity,
    title: "24/7 Monitoring & NOC",
    text: "Proactive alerts, incident response, uptime SLAs.",
  },
];

const dcServices = [
  { icon: HardHat, title: "Data Center Staffing", text: "Vetted technicians ready on-site." },
  {
    icon: ServerCog,
    title: "Rack & Stack",
    text: "Server install, cabling, labeling, commissioning.",
  },
  { icon: Cable, title: "Network Cabling", text: "Copper, fiber, structured cabling at scale." },
  { icon: Snowflake, title: "Power & Cooling", text: "PDU, UPS, CRAC, hot/cold aisle expertise." },
  { icon: Wrench, title: "Remote Hands", text: "On-demand smart hands, for infrastructure operations." },
];

export function ServiceDomains() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[color:var(--brand-bright)]/10 text-[color:var(--brand-deep)]">
            What we do
          </div>
          <h2 className="mt-4 text-4xl md:text-6xl font-serif font-normal tracking-tight">
            Expertise across <span className="text-[color:var(--brand-deep)]">the technology stack.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            From AI infrastructure to physical rack & stack — one partner for every layer of the
            modern data center.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* IT & AI */}
          <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg">
            <div className="aspect-[16/8] overflow-hidden bg-slate-200">
              <img
                src="https://images.unsplash.com/photo-1591808216268-ce0b82787efe?auto=format&fit=crop&w=1400&q=80"
                alt="AI infrastructure and GPU clusters"
                className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="p-5 sm:p-8">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Technology solutions
              </div>
              <h3 className="mt-2 text-2xl md:text-3xl font-heading font-bold">IT & AI Services</h3>
              <ul className="mt-6 grid sm:grid-cols-2 gap-4">
                {itServices.map((s) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.title} className="flex gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[color:var(--brand-deep)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-semibold text-sm">{s.title}</div>
                        <div className="mt-1 text-sm text-slate-600">{s.text}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Link
                to="/services"
                hash="it-ai"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[color:var(--brand-deep)] hover:gap-3 transition-all"
              >
                Explore IT Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* DC & Infra */}
          <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg">
            <div className="aspect-[16/8] overflow-hidden bg-slate-200">
              <img
                src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80"
                alt="Data center technicians working on server racks"
                className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="p-5 sm:p-8">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Infrastructure & workforce
              </div>
              <h3 className="mt-2 text-2xl md:text-3xl font-heading font-bold">
                Data Center & Infrastructure
              </h3>
              <ul className="mt-6 grid sm:grid-cols-2 gap-4">
                {dcServices.map((s) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.title} className="flex gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[color:var(--brand-deep)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-semibold text-sm">{s.title}</div>
                        <div className="mt-1 text-sm text-slate-600">{s.text}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Link
                to="/services"
                hash="data-center"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[color:var(--brand-deep)] hover:gap-3 transition-all"
              >
                Explore Infrastructure Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
