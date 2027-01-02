import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: `Terms for using the ${site.name} website.`,
};

function isPlaceholder(value: string): boolean {
  return !value.trim() || /xxxx|placeholder|todo_domain/i.test(value);
}

export default function TermsPage() {
  const { phone, email, address } = site.contact;
  const phoneReady = !isPlaceholder(phone);
  const emailReady = !isPlaceholder(email);

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-16 sm:px-6">
      <header>
        <h1 className="text-3xl sm:text-4xl">Terms of service</h1>
        <p className="mt-3 text-sm text-navy/70">
          Last updated: {site.copyrightYear}
        </p>
        <p className="mt-4 text-lg">
          By accessing this website, you agree to the general terms set out
          below regarding the information and resources provided by {site.name}.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl">Informational purpose</h2>
        <p>
          Content on this site describes {site.name}&apos;s school STEM
          education, laboratory, curriculum and teacher training offerings.
          Nothing on this site constitutes a binding quotation, service contract
          or guarantee of programme availability. Specific terms, equipment
          lists, schedules and deliverables are agreed separately in writing
          with each school.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">Regulatory and board references</h2>
        <p>
          Where this website summarises public circulars or guidelines (such as
          CBSE Composite Skill Lab requirements), those summaries are provided
          for convenience only. {site.name} is not a CBSE-authorised vendor and
          does not guarantee affiliation or regulatory compliance. Schools should
          always verify the latest rules directly on the relevant official
          websites.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">Intellectual property</h2>
        <p>
          All original text, curriculum summaries, logos, graphics and layouts
          on this website belong to {site.name} or are used with permission. Do
          not copy or republish website materials for commercial use without
          prior written consent.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">External links</h2>
        <p>
          This site links to external resources such as official board documents
          and messaging tools. {site.name} is not responsible for the content or
          availability of external websites.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">Updates to these terms</h2>
        <p>
          We may update these terms as our website and services evolve. Please
          check this page periodically for changes. See also our{" "}
          <Link href="/privacy" className="underline">
            privacy policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3 rounded-xl border-2 border-navy/15 bg-haze p-6">
        <h2 className="text-xl">Questions</h2>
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

