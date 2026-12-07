import Image from "next/image";

type Props = {
  src: string;
  /** Tint strength, 0 to 100. A single flat navy layer, never a gradient. */
  overlay?: number;
  /** Tailwind object-position utility. */
  position?: string;
  priority?: boolean;
};

/**
 * Full-bleed background photo with a flat brand-navy tint, magazine-cover style.
 * Decorative: any meaningful message must also exist as text. Place inside a
 * `relative isolate overflow-hidden` parent; put content in a `relative z-10` child.
 */
export function PhotoBackdrop({
  src,
  overlay = 68,
  position = "object-center",
  priority = false,
}: Props) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        priority={priority}
        className={`object-cover ${position}`}
      />
      <div className="absolute inset-0 bg-navy" style={{ opacity: overlay / 100 }} />
    </div>
  );
}
