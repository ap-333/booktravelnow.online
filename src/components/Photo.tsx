import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Tailwind aspect utility, e.g. "aspect-[4/3]". */
  aspect?: string;
  /** Tailwind object-position utility, e.g. "object-[50%_40%]". */
  position?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Rounded, cropped photo. Dimensions are set so layout never shifts. */
export function Photo({
  src,
  alt,
  width,
  height,
  aspect = "aspect-[4/3]",
  position = "object-center",
  sizes = "(min-width: 1024px) 45vw, 100vw",
  priority = false,
  className = "",
}: Props) {
  return (
    <figure className={`overflow-hidden rounded-2xl bg-soft ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={`h-auto w-full object-cover ${aspect} ${position}`}
      />
    </figure>
  );
}
