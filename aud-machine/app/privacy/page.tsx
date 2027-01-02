import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} collects and uses information submitted through this website.`,
};

function isPlaceholder(value: string): boolean {
  return !value.trim() || /xxxx|placeholder|todo_domain/i.test(value);
}

export default function PrivacyPage() {
  const { phone, email, address } = site.contact;
  const phoneReady = !isPlaceholder(phone);
  const emailReady = !isPlaceholder(email);

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-16 sm:px-6">
      <header>
        <h1 className="text-3xl sm:text-4xl">Privacy policy</h1>
        <p className="mt-3 text-sm text-navy/70">
          Last updated: {site.copyrightYear}
        </p>
        <p className="mt-4 text-lg">
          This policy explains how {site.name} handles information you share
          when visiting this website or submitting a school enquiry.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl">Information we collect</h2>
        <p>
          When you submit the consultation form on our{" "}
          <Link href="/contact" className="underline">
            contact page
          </Link>
          , we ask for details such as your school name, contact person, email
          address, phone number, city and state, approximate student count,
          enquiry topic and message.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">How we use this information</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>To respond to your enquiry and discuss your school&apos;s needs.</li>
          <li>To follow up on consultations you have requested.</li>
          <li>To improve the clarity and usefulness of this website.</li>
        </ul>
        <p>We do not sell your personal or school contact information.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">Form delivery and third-party services</h2>
        <p>
          When the enquiry form is active, submissions are transmitted through
          Web3Forms to deliver your message to our team. If you choose to click
          a WhatsApp chat link, you will be redirected to WhatsApp, which is
          governed by its own privacy terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">Your choices</h2>
        <p>
          You may ask us to update or delete enquiry details you have sent us by
          reaching out using the contact details below.
        </p>
      </section>

      <section className="space-y-3 rounded-xl border-2 border-navy/15 bg-haze p-6">
        <h2 className="text-xl">Contact {site.name}</h2>
        <address className="space-y-1 not-italic">
          <p>{address}</p>
          <p>
            Phone:{" "}
            {phoneReady ? (
              <a
                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                className="underline hover:text-steel"
              >
                {phone}
              </a>
            ) : (
              phone
            )}
          </p>
          <p>
            Email:{" "}
            {emailReady ? (
              <a
                href={`mailto:${email}`}
                className="underline hover:text-steel"
              >
                {email}
              </a>
            ) : (
              <span>Pending domain purchase</span>
            )}
          </p>
        </address>
      </section>
    </div>
  );
}

