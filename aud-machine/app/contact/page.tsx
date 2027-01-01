import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a consultation",
  description:
    "Tell AUD Machine about your school and what you need: a lab, a curriculum, teacher training or support for an existing lab.",
};

function isPlaceholder(value: string): boolean {
  return !value.trim() || /xxxx|placeholder/i.test(value);
}

export default function ContactPage() {
  const { phone, email, address } = site.contact;
  const phoneReady = !isPlaceholder(phone);
  const emailReady = !isPlaceholder(email);

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <h1 className="text-3xl sm:text-4xl">Book a consultation</h1>
        <p className="mt-4 text-lg">
          Tell us about your school and what you are planning. We will reply to
          discuss your space, students and goals.
        </p>
        <address className="mt-8 space-y-1 not-italic">
          <p>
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
            {emailReady ? (
              <a
                href={`mailto:${email}`}
                className="underline hover:text-steel"
              >
                {email}
              </a>
            ) : (
              email
            )}
          </p>
          <p>{address}</p>
        </address>
      </div>

      <ContactForm />
    </div>
  );
}
