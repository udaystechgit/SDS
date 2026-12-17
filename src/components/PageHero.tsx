import logo from "@/assets/brand/sds-logo-transparent.png";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  showLogo?: boolean;
}

export function PageHero({ eyebrow, title, description, image, showLogo }: PageHeroProps) {
  return (
    <section className="border-b border-slate-200 bg-white text-slate-900">
      <div className={`mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 lg:py-14 ${image ? "lg:grid-cols-[1.15fr_1fr]" : ""}`}>
        <div className="min-w-0 max-w-3xl">
          {showLogo && <img src={logo} alt="SDS Consulting Services" className="mb-5 h-auto w-32 object-contain"/>}
          {eyebrow && <p className="text-xs font-bold uppercase tracking-widest text-[color:var(--brand-deep)]">{eyebrow}</p>}
          <h1 className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-[color:var(--brand-deep)] sm:text-4xl lg:text-5xl">{title}</h1>
          {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>}
        </div>
        {image && <div className="overflow-hidden rounded-lg bg-slate-100"><img src={image} alt="" className="aspect-[16/9] w-full object-cover"/></div>}
      </div>
    </section>
  );
}
