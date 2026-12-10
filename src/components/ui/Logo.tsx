/** The MO monogram, rendered from the shared site icon. */
export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      alt=""
      width={size}
      height={size}
      aria-hidden
      className="rounded-xl shadow-[0_0_24px_-6px_rgb(101_231_255/.6)]"
      style={{ width: size, height: size }}
    />
  );
}
