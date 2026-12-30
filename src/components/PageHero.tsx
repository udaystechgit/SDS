import logo from "@/assets/brand/sds-logo-header.webp";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  showLogo?: boolean;
}

export function PageHero({ eyebrow, title, description, image, showLogo }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--navy)] text-white">
      {image && <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center"/>}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080f1d]/95 via-[#080f1d]/85 to-[#0a1e45]/55"/>
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:py-32">
        <div className="max-w-5xl">
          {showLogo && <div className="mb-6 inline-flex rounded-md overflow-hidden"><img src={logo} alt="SDS Consulting Services" width={1000} height={302} className="h-auto w-52 max-w-full object-contain"/></div>}
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">{eyebrow}</p>}
          <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-7xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">{description}</p>}
        </div>
      </div>
    </section>
  );
}
