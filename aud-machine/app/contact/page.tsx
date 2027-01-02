import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import DomainBackdrop from "@/components/DomainBackdrop";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a consultation",
  description:
    "Fast consultation form for school principals, coordinators, and procurement teams planning a Composite Skill Lab, ATL, STEM & Robotics Lab, or Makerspace.",
};

function isEmailPending(value: string): boolean {
  return !value.trim() || /xxxx|placeholder|todo_domain/i.test(value);
}

export default function ContactPage() {
  const { phone, email, address, whatsapp } = site.contact;
  const emailPending = isEmailPending(email);
  const whatsappValid = /^\d{8,15}$/.test(whatsapp);

  return (
    <DomainBackdrop domain="all" surface="ivory">
      <div className="aud-shell grid gap-10 py-14 lg:grid-cols-5 lg:gap-14 lg:py-20">
        <div className="lg:col-span-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/20 px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
            Principals &amp; Procurement
          </p>
          <h1 className="mt-4 text-3xl sm:text-5xl">Book a consultation</h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/85 sm:text-lg">
            Share your lab track, grade range, and timeline. We respond with a
            practical room layout, equipment scope, and rollout plan.
          </p>

          <div className="mt-8 space-y-4 rounded-2xl border border-navy/12 bg-white p-6">
            <div>
              <p className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
                Phone / WhatsApp
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-navy">
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="underline decoration-lime decoration-2 underline-offset-4 hover:text-steel"
                >
                  {phone}
                </a>
              </p>
              {whatsappValid && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-full border border-navy/15 bg-navy px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-steel"
                >
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#25a56a]" />
                  Message on WhatsApp
                </a>
              )}
            </div>

            <div className="border-t border-navy/10 pt-4">
              <p className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
                Official Domain Email
              </p>
              {emailPending ? (
                <p className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-navy/15 bg-ivory px-3 py-1 text-xs font-semibold text-navy">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-coral" />
                  Pending domain purchase
                </p>
              ) : (
                <p className="mt-1 font-medium text-navy">
                  <a href={`mailto:${email}`} className="underline hover:text-steel">
                    {email}
                  </a>
                </p>
              )}
            </div>

            <div className="border-t border-navy/10 pt-4">
              <p className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
                Office
              </p>
              <p className="mt-1 text-sm text-ink/85">{address}</p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </DomainBackdrop>
  );
}
