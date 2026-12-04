// The dotted red divider from the AUD Machine brochure.
export default function SquareDivider({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`divider-squares ${className}`} />;
}
