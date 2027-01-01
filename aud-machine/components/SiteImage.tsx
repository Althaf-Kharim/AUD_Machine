import Image from "next/image";
import { images, type ImageKey } from "@/lib/images";

type SiteImageProps = {
  name: ImageKey; // which photo (see lib/images.ts)
  alt: string; // describe the photo for screen readers
  className?: string; // shape and size, e.g. "aspect-[4/3]"
};

// Shows the real photo when one is set in lib/images.ts,
// otherwise a branded placeholder.
export default function SiteImage({ name, alt, className = "aspect-[4/3]" }: SiteImageProps) {
  const entry = images[name];

  return (
    <div
      className={`relative overflow-hidden rounded-xl border-2 border-navy bg-mist ${className}`}
    >
      {entry.src ? (
        <Image
          src={entry.src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="photo-placeholder absolute inset-0 flex items-end">
          <p className="m-3 rounded-lg bg-cream px-3 py-1.5 text-sm font-medium">
            Photo placeholder: {entry.label}
          </p>
        </div>
      )}
    </div>
  );
}
