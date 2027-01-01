"use client";

import Link from "next/link";
import { type FormEvent, type ReactNode, useState } from "react";
import { site } from "@/lib/site";

const topics = [
  "Composite Skill Lab setup",
  "STEM or robotics lab",
  "Atal Tinkering Lab setup or support",
  "Makerspace lab",
  "Curriculum for our school",
  "Teacher training",
  "Support for an existing lab",
  "Something else",
];

const input =
  "mt-1 w-full rounded-lg border-2 border-navy/30 bg-white px-3 py-2.5 focus:border-navy";

type Status = "idle" | "submitting" | "success" | "error";

function isPlaceholderKey(key: string): boolean {
  const trimmed = key.trim();
  return !trimmed || /xxxx|placeholder/i.test(trimmed);
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-navy">
      {label}
      {children}
    </label>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const keyMissing = isPlaceholderKey(site.formAccessKey);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (keyMissing) {
      setStatus("error");
      setErrorMessage(
        "This enquiry form is not yet connected to a live inbox. Please try again once our contact details are published.",
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const formData = new FormData(form);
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

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while sending your enquiry. Please check your connection and try again.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border-2 border-navy/15 bg-haze p-6 sm:p-8 lg:col-span-3"
      noValidate={false}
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

      {keyMissing && (
        <p
          role="status"
          className="rounded-lg border-2 border-coral/40 bg-white px-4 py-3 text-sm text-navy"
        >
          Note: enquiry form delivery is temporarily unavailable while contact
          configuration is being finalised.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="School name">
          <input name="school" required className={input} />
        </Field>
        <Field label="Contact person">
          <input name="name" required className={input} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required className={input} />
        </Field>
        <Field label="Phone">
          <input name="phone" type="tel" required className={input} />
        </Field>
        <Field label="City and state">
          <input name="location" required className={input} />
        </Field>
        <Field label="Approximate number of students">
          <input name="students" type="number" min="1" className={input} />
        </Field>
      </div>

      <Field label="What are you looking for?">
        <select name="topic" required className={input} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field label="Anything else we should know?">
        <textarea name="message" rows={4} className={input} />
      </Field>

      <p className="text-sm">
        We use these details only to reply to you. See our{" "}
        <Link href="/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>

      {status === "success" && (
        <p
          role="status"
          aria-live="polite"
          className="rounded-lg border-2 border-navy bg-white px-4 py-3 text-sm font-medium text-navy"
        >
          Thank you. Your enquiry has been sent and we will reply to discuss
          your school&apos;s space, students and goals.
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          aria-live="assertive"
          className="rounded-lg border-2 border-coral bg-white px-4 py-3 text-sm font-medium text-navy"
        >
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting" || keyMissing}
        className="btn btn-primary cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send enquiry"}
      </button>
    </form>
  );
}

