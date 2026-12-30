import wordmarkArtwork from "@/assets/brand/sds-logo-header.webp";

/** Preserve the original SDS letterforms, including the blue cut in the D.
 * The crop shows only the approved SDS artwork, not the former company suffix. */
export function BrandWordmark({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <span className={light ? "inline-flex min-w-0 items-center gap-2.5 text-[#0b3d91]" : "inline-flex min-w-0 items-center gap-2.5 text-white"} aria-label="SDS Consulting">
      {!light && <img src="/icons/sds-emblem-192.png" width={192} height={192} alt="" className={compact ? "h-10 w-10 shrink-0 object-contain mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_99%)]" : "h-11 w-11 shrink-0 object-contain mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_99%)] sm:h-14 sm:w-14"} />}
      <span className="flex shrink-0 flex-col leading-none" aria-hidden="true">
        <span className={`block aspect-[410/112] shrink-0 ${compact ? "w-[104px]" : "w-[112px] sm:w-[136px]"} ${light ? "" : "mix-blend-screen"}`}
          style={{ backgroundImage: `url(${wordmarkArtwork})`, backgroundSize: "243.902439% auto", backgroundPosition: "62.372881% 32.631579%", backgroundRepeat: "no-repeat" }} />
        <span className={light ? "mt-1 whitespace-nowrap text-[9px] font-semibold uppercase leading-none tracking-[0.18em] text-[#0b3d91] sm:text-[11px]" : "mt-1 whitespace-nowrap text-[9px] font-semibold uppercase leading-none tracking-[0.18em] text-slate-200 sm:text-[11px]"}>Consulting</span>
      </span>
    </span>
  );
}
