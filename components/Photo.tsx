import Image from "next/image";

type Media = { src: string; alt: string; w: number; h: number };

// A photo filling its card. object-cover, lazy by default, priority for the hero.
export default function Photo({
  media,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  media: Media;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.w}
      height={media.h}
      priority={priority}
      sizes={sizes}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
