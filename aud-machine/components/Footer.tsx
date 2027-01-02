import Link from "next/link";
import Logo from "./Logo";
import SquareDivider from "./SquareDivider";
import { site, nav, footerLinks } from "@/lib/site";

function isPlaceholder(value: string): boolean {
  return !value.trim() || /xxxx|placeholder|todo_domain/i.test(value);
}

export default function Footer() {
  const solutions = nav.find((n) => n.label === "Solutions")?.children ?? [];
  const services = nav.find((n) => n.label === "Services")?.children ?? [];
  const { phone, email, address } = site.contact;
  const phoneReady = !isPlaceholder(phone);
  const emailReady = !isPlaceholder(email);
  const liveSocial = site.social.filter(
    (s) => s.href.trim() && s.href.trim() !== "#",
  );

  return (
    <footer className="bg-navy text-cream">
      <SquareDivider />

      <div className="aud-shell grid gap-10 py-14 md:grid-cols-3 lg:grid-cols-12">
        {/* Brand + contact */}
        <div className="md:col-span-3 lg:col-span-5">
          <Logo layout="stacked" tone="light" className="h-24 w-auto" />
          <p className="mt-5 max-w-sm text-cream/80">{site.description}</p>

          <address className="mt-6 space-y-1 not-italic text-cream/90">
            <p>{address}</p>
            <p>
              {phoneReady ? (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="hover:text-lime"
                >
                  {phone}
                </a>
              ) : (
                phone
              )}
            </p>
            <p>
              {emailReady ? (
                <a href={`mailto:${email}`} className="hover:text-lime">
                  {email}
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-cream/75">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-coral" />
                  Official email pending domain purchase
                </span>
              )}
            </p>
          </address>

          {liveSocial.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {liveSocial.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg border-2 border-cream/40 px-3 py-1.5 text-sm hover:border-lime hover:text-lime"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Link columns */}
        <FooterColumn title="Solutions" links={solutions} />
        <FooterColumn title="Services" links={services} />
        <FooterColumn title="Company" links={footerLinks.company} />
      </div>

      <div className="border-t border-cream/15">
        <div className="aud-shell flex flex-col gap-3 py-5 text-sm text-cream/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. {site.secondaryTagline}
          </p>
          <ul className="flex gap-5">
            {footerLinks.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="lg:col-span-2">
      <h2 className="text-lg text-lime">{title}</h2>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-cream/85 hover:text-lime">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
