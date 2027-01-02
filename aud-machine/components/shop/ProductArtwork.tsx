import Image from "next/image";
import type { StoreProduct } from "@/lib/store/types";

function categoryBadge(product: StoreProduct): string {
  const src = (product.source_category ?? "").toLowerCase();
  if (src.includes("microcontroller")) return "MCU / BOARD";
  if (src.includes("sensor")) return "SENSOR";
  if (src.includes("motor") && src.includes("driver")) return "DRIVER";
  if (src.includes("motor")) return "ACTUATOR";
  if (src.includes("communication")) return "RF / COMMS";
  if (src.includes("power")) return "POWER";
  if (src.includes("chassis")) return "MECHANICAL";
  if (src.includes("tool")) return "LAB TOOL";
  if (src.includes("drone")) return "DRONE";
  return "AUD PART";
}

export default function ProductArtwork({
  product,
  className = "aspect-[4/3]",
  priority = false,
}: {
  product: StoreProduct;
  className?: string;
  priority?: boolean;
}) {
  const primaryImage = product.images[0]?.url;

  return (
    <div
      className={`photo-placeholder relative w-full overflow-hidden rounded-xl border border-navy/10 bg-cream ${className}`}
    >
      {primaryImage ? (
        <Image
          src={primaryImage}
          alt={product.images[0]?.alt || product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          unoptimized
          className="object-contain p-3"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
          <span className="rounded-full border border-navy/20 bg-navy/90 px-2.5 py-0.5 font-heading text-[10px] font-bold uppercase tracking-widest text-lime">
            {categoryBadge(product)}
          </span>
          <span className="font-mono text-[11px] font-semibold text-steel">
            {product.sku}
          </span>
          <span className="line-clamp-2 max-w-[180px] font-heading text-xs font-semibold text-navy/80">
            {product.name}
          </span>
        </div>
      )}
    </div>
  );
}
