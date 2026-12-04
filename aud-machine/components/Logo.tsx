import Image from "next/image";

type LogoProps = {
  layout?: "horizontal" | "stacked"; // horizontal = icon + name side by side
  tone?: "dark" | "light"; // use "light" on navy backgrounds
  className?: string; // controls the size, e.g. "h-10 w-auto"
  priority?: boolean;
};

const sizes = {
  horizontal: { width: 1100, height: 165 },
  stacked: { width: 900, height: 386 },
};

export default function Logo({
  layout = "horizontal",
  tone = "dark",
  className = "h-10 w-auto",
  priority = false,
}: LogoProps) {
  const { width, height } = sizes[layout];
  const src = `/images/logo-${layout}${tone === "light" ? "-light" : ""}.png`;
  return (
    <Image
      src={src}
      alt="AUD Machine"
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
