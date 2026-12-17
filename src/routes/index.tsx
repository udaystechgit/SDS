import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/Hero";
import { ServiceDomains } from "@/components/ServiceDomains";
import { CtaBanner } from "@/components/CtaBanner";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildSeoMeta } from "@/lib/seo";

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

function Index() {
  return (
    <SiteShell>
      <Hero />

      <ServiceDomains />

      {/* Why SDS */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-xl overflow-hidden bg-slate-200">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80"
              alt="Technology hardware and circuitry"
              className="aspect-[5/4] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[color:var(--brand-bright)]">
              Why SDS
            </div>
            <h2 className="mt-3 text-4xl md:text-6xl font-serif font-normal tracking-tight">
              Built for <span className="text-blue-700">enterprise operations</span>.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              SDS Consulting Services combines technical staffing and infrastructure services to support enterprise technology projects, from deployment to ongoing operations.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-4 text-sm">
              {[
                "Technical workforce sourcing",
                "Service-level planning",
                "Vendor-neutral architecture",
                "Hyperscaler-ready workflows",
                "NOC & remote hands support",
                "Compliance & safety first",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-700" />
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-800 hover:underline">About SDS <ArrowRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">For businesses</p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">Build your technical workforce.</h2>
            <p className="mt-3 text-slate-600">Discuss your staffing, infrastructure and technology requirements with our team.</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-800 hover:underline">Talk to our team <ArrowRight className="h-4 w-4"/></Link>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">For professionals</p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">Find your next opportunity.</h2>
            <p className="mt-3 text-slate-600">Explore technical roles in data centers, infrastructure and enterprise technology.</p>
            <Link to="/careers" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-800 hover:underline">Explore careers <ArrowRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>
      <CtaBanner />
    </SiteShell>
  );
}
