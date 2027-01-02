import { site } from "@/lib/site";

// Floating chat button, bottom-right on every page.
export default function WhatsAppButton() {
  const whatsapp = site.contact.whatsapp;
  // Hide while placeholder X's or non-digits remain.
  if (!/^\d{8,15}$/.test(whatsapp)) {
    return null;
  }

  return (
    <a
      href={`https://wa.me/${whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-[0_14px_32px_-12px_rgba(1,25,88,0.45)] transition hover:-translate-y-0.5 hover:bg-steel"
    >
      <span
        aria-hidden="true"
        className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#25a56a]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H10l-5 4v-4H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
        <path d="M8 9.5h8M8 12.5h5" />
      </svg>
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
