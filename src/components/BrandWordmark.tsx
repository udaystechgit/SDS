/** The approved SDS emblem paired with a readable, responsive wordmark. */
export function BrandWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5 text-white" aria-label="SDS Consulting Services">
      <img src="/icons/sds-emblem-192.png" width={192} height={192} alt="" className={compact ? "h-10 w-10 shrink-0 object-contain mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_99%)]" : "h-11 w-11 shrink-0 object-contain mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_99%)] sm:h-14 sm:w-14"} />
      <span className="flex flex-col leading-none">
        <span className={compact ? "font-heading text-[1.45rem] font-extrabold tracking-[0.13em]" : "font-heading text-[1.55rem] font-extrabold tracking-[0.13em] sm:text-[1.85rem]"}>SDS</span>
        <span className="mt-1 whitespace-nowrap text-[8px] font-semibold uppercase leading-none tracking-[0.13em] text-slate-200 sm:text-[10px]">Consulting Services</span>
      </span>
    </span>
  );
}
