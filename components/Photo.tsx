import Image from "next/image";

type Media = { src: string; alt: string; w: number; h: number };

// A photo filling its card. Served as the WebP we already sized, not
// through the image optimizer (it timed out on first hits on Netlify).
export default function Photo({
  media,
  className = "",
  priority = false,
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
      unoptimized
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
