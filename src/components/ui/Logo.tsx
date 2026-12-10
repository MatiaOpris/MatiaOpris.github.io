/** The MO monogram. */
export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <span
      className="relative grid place-items-center overflow-hidden rounded-xl border border-cyan/40 bg-gradient-to-br from-graphite to-obsidian font-display font-semibold text-ice shadow-[0_0_24px_-6px_rgb(101_231_255/.6)]"
      style={{ width: size, height: size, fontSize: size * 0.33 }}
    >
      <span className="relative z-10 tracking-tight">MO</span>
      <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M27 2 12 22h9l-3 16 14-22h-9l4-14Z" fill="rgb(101 231 255 / .22)" />
      </svg>
    </span>
  );
}
