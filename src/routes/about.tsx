import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Target, Eye, Award, Shield, Zap, Heart } from "lucide-react";
import logo from "@/assets/brand/sds-logo-transparent.png";
import { buildSeoMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: buildSeoMeta({
      title: "About SDS Consulting Services | AI Infrastructure & Data Center Experts",
      description:
        "Learn about SDS Consulting Services, a Wisconsin-based AI data center staffing and infrastructure support company focused on reliable, scalable, and enterprise-ready solutions.",
      path: "/about",
    }),
  }),
  component: AboutPage,
});

const strengths = [
  {
    icon: Shield,
    title: "Enterprise focus",
    text: "Supporting enterprise infrastructure and technology requirements.",
  },
  {
    icon: Zap,
    title: "Rapid Mobilization",
    text: "Workforce planning aligned with project needs.",
  },
  {
    icon: Award,
    title: "Technical talent",
    text: "Skills aligned with technical role requirements.",
  },
  {
    icon: Heart,
    title: "People-first Culture",
    text: "We invest in our staff so they invest in your uptime.",
  },
];

function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About SDS"
        title="Built for the Future of AI Infrastructure"
        description="Based in Caledonia, Wisconsin, SDS Consulting Services blends elite consulting rigor with hands-on data center expertise."
        image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=80"
        showLogo
      />

      {/* Story */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-xl overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80"
              alt="Modern workplace"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[color:var(--brand-bright)]">
              Our Story
            </div>
            <h2 className="mt-3 text-3xl md:text-5xl font-heading font-bold">
              From Caledonia, for the world's data centers.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              SDS Consulting Services connects technical professionals with infrastructure and enterprise technology projects. Our focus is workforce support, deployment and operational services.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Identity */}
      <section className="py-16 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-[color:var(--brand-bright)]/20 blur-2xl" />
              <img
                src={logo}
                alt="SDS Consulting Services logo"
                className="relative h-auto w-64 object-contain drop-shadow-[0_22px_34px_rgba(11,61,145,0.22)]"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[color:var(--brand-bright)]">
              Brand Identity
            </div>
            <h2 className="mt-2 text-2xl md:text-3xl font-heading font-bold">The SDS mark</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Our logo brings together two interlocking circuit shapes — a metaphor for the human +
              machine partnership that defines modern AI infrastructure. The deep blue represents
              trust and engineering precision; the silver represents the physical hardware we deploy
              and maintain.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-xl p-8 bg-card border border-border shadow-sm">
            <Target className="h-8 w-8 text-[color:var(--brand-deep)]" />
            <h3 className="mt-4 text-2xl font-heading font-bold">Mission</h3>
            <p className="mt-3 text-muted-foreground">
              To power the world's AI ambitions with the most skilled, most reliable data center
              workforce on the planet.
            </p>
          </div>
          <div className="rounded-xl p-8 bg-gradient-brand text-white shadow-sm">
            <Eye className="h-8 w-8" />
            <h3 className="mt-4 text-2xl font-heading font-bold">Vision</h3>
            <p className="mt-3 text-white/85">
              A world where every breakthrough in AI is matched by the infrastructure excellence
              required to deliver it — at any scale, anywhere.
            </p>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-12 lg:py-16 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center">
            Why teams choose SDS
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="rounded-2xl p-6 bg-card border border-border">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="mt-4 font-heading font-bold">{s.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </SiteShell>
  );
}
