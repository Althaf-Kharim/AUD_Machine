import Link from "next/link";

export default function FinalCta() {
  return (
    <section className="bg-transparent">
      <div className="aud-shell py-20">
        <div className="rounded-xl bg-navy p-8 text-cream sm:p-14">
          <h2 className="max-w-2xl text-3xl sm:text-4xl">
            Bring a hands-on lab to your school
          </h2>
          <p className="mt-5 max-w-xl text-lg text-cream/85">
            Tell us about your school and we will plan a consultation around
            your classes, space and goals.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-lime-on-dark">
              Book a consultation
            </Link>
            <Link href="/curriculum" className="btn btn-outline-light">
              See the curriculum
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
