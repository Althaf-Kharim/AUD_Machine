"use client";

import Link from "next/link";
import { type FormEvent, type ReactNode, useState } from "react";
import { site } from "@/lib/site";

const roles = [
  "Principal / Vice Principal",
  "Academic Coordinator / HOD",
  "Procurement / Purchase Officer",
  "Teacher / Lab In-Charge",
  "School Management / Trustee",
  "Other",
];

const labTracks = [
  "Composite Skill Lab (CBSE)",
  "Atal Tinkering Lab (AIM / NITI Aayog)",
  "STEM & Robotics Lab",
  "Makerspace Lab",
  "Curriculum & Teacher Training",
  "Support for an Existing Lab",
  "Multiple Labs / Custom Plan",
];

const input =
  "mt-1.5 w-full rounded-xl border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-ink/45 focus:border-navy focus:outline-none focus:ring-2 focus:ring-lime/45";

type Status = "idle" | "submitting" | "success" | "error";

type SubmittedSummary = {
  name: string;
  school: string;
  role: string;
  track: string;
  phone: string;
};

function isPlaceholderKey(key: string): boolean {
  const trimmed = key.trim();
  return !trimmed || /xxxx|placeholder|todo/i.test(trimmed);
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-semibold text-navy">
      <span>{label}</span>
      {hint && <span className="ml-1.5 text-xs font-normal text-ink/65">{hint}</span>}
      {children}
    </label>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [summary, setSummary] = useState<SubmittedSummary | null>(null);
  const keyMissing = isPlaceholderKey(site.formAccessKey);
  const whatsappValid = /^\d{8,15}$/.test(site.contact.whatsapp);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload: SubmittedSummary = {
      name: String(formData.get("name") || "").trim(),
      school: String(formData.get("school") || "").trim(),
      role: String(formData.get("role") || "").trim(),
      track: String(formData.get("track") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
    };

    if (keyMissing) {
      setSummary(payload);
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      formData.set("access_key", site.formAccessKey);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        setStatus("error");
        setErrorMessage(
          result.message || "We could not send your enquiry. Please try again.",
        );
        return;
      }

      setSummary(payload);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while sending your enquiry. Please check your connection or message us on WhatsApp.",
      );
    }
  }

  if (status === "success" && summary) {
    const waText = encodeURIComponent(
      `Hello AUD Machine, I am ${summary.name} (${summary.role}) from ${summary.school}. Interested in: ${summary.track}. Phone: ${summary.phone}.`,
    );

    return (
      <div
        role="status"
        aria-live="polite"
        className="stage-fade-in rounded-3xl border border-navy/15 bg-white p-7 shadow-[0_20px_48px_-26px_rgba(1,25,88,0.2)] sm:p-9 lg:col-span-3"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/25 px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-navy" />
          {keyMissing ? "Enquiry brief ready" : "Enquiry received"}
        </p>

        <h2 className="mt-4 text-2xl sm:text-3xl">
          Thank you, {summary.name}
        </h2>
        <p className="mt-2 max-w-xl text-base text-ink/85">
          {keyMissing
            ? "Our official domain inbox is being finalised. Your brief is formatted below—tap WhatsApp or call us directly so our team can respond immediately."
            : "Your enquiry has been recorded. Our team will reach out to discuss room layout, grade alignment, and timeline."}
        </p>

        <dl className="mt-6 grid gap-3 rounded-2xl border border-navy/10 bg-ivory p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
              School / Organisation
            </dt>
            <dd className="mt-0.5 font-medium text-navy">{summary.school}</dd>
          </div>
          <div>
            <dt className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
              Role
            </dt>
            <dd className="mt-0.5 font-medium text-navy">{summary.role}</dd>
          </div>
          <div>
            <dt className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
              Lab Track
            </dt>
            <dd className="mt-0.5 font-medium text-navy">{summary.track}</dd>
          </div>
          <div>
            <dt className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
              Phone / WhatsApp
            </dt>
            <dd className="mt-0.5 font-medium text-navy">{summary.phone}</dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap gap-3">
          {whatsappValid && (
            <a
              href={`https://wa.me/${site.contact.whatsapp}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Send brief on WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setSummary(null);
            }}
            className="btn btn-outline"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-navy/15 bg-white p-6 shadow-[0_20px_48px_-26px_rgba(1,25,88,0.18)] sm:p-9 lg:col-span-3"
    >
      <input
        type="hidden"
        name="subject"
        value="New school enquiry: AUD Machine website"
      />
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="border-b border-navy/10 pb-4">
        <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
          Quick consultation brief
        </p>
        <p className="mt-1 text-sm text-ink/80">
          Takes under a minute—built for principals, coordinators, and procurement teams.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <input
            name="name"
            required
            placeholder="Your full name"
            className={input}
          />
        </Field>
        <Field label="School / Organisation">
          <input
            name="school"
            required
            placeholder="School or trust name"
            className={input}
          />
        </Field>
        <Field label="Role">
          <select name="role" required defaultValue="" className={input}>
            <option value="" disabled>
              Select your role
            </option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Lab Track">
          <select name="track" required defaultValue="" className={input}>
            <option value="" disabled>
              Choose a lab or programme
            </option>
            {labTracks.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Phone / WhatsApp">
        <input
          name="phone"
          type="tel"
          required
          placeholder="+91 98XXXXXXXX"
          className={input}
        />
      </Field>

      <Field label="Message" hint="(optional)">
        <textarea
          name="message"
          rows={4}
          placeholder="Room size, target grades, timeline, or procurement questions..."
          className={input}
        />
      </Field>

      {keyMissing && (
        <p
          role="status"
          className="rounded-xl border border-navy/12 bg-ivory px-4 py-3 text-xs leading-relaxed text-ink/85"
        >
          Email inbox routing is pending domain purchase. Submitting formats your
          brief immediately for one-tap WhatsApp or phone follow-up.
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          aria-live="assertive"
          className="rounded-xl border border-coral/50 bg-coral/5 px-4 py-3 text-sm font-medium text-navy"
        >
          {errorMessage}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-ink/75">
          Used solely to reply to your enquiry. See our{" "}
          <Link href="/privacy" className="underline hover:text-navy">
            privacy policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
