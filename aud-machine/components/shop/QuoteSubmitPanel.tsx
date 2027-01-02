"use client";

import { useState, type FormEvent } from "react";
import { submitBomQuote, type CheckoutItemPayload } from "@/lib/store/checkout-client";

export default function QuoteSubmitPanel({
  items,
  onSuccess,
}: {
  items: CheckoutItemPayload[];
  onSuccess?: (quoteRef: string) => void;
}) {
  const [organization, setOrganization] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quoteRef, setQuoteRef] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await submitBomQuote({
        items,
        organization,
        contactName,
        email,
        phone,
        notes,
      });
      if (!res.ok || !res.quoteRef) {
        setError(res.error ?? "Failed to submit BOM quote.");
        return;
      }
      setQuoteRef(res.quoteRef);
      onSuccess?.(res.quoteRef);
    } catch {
      setError("Network error while submitting quote.");
    } finally {
      setSubmitting(false);
    }
  }

  if (quoteRef) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
        <p className="font-semibold">BOM Quote Submitted</p>
        <p className="mt-1">Reference: <span className="font-mono font-semibold">{quoteRef}</span></p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 border-t border-slate-200 pt-4">
      <input
        type="text"
        placeholder="School / Organization"
        value={organization}
        onChange={(e) => setOrganization(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder="Contact name"
          value={contactName}
          onChange={(e) => setContactName(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="tel"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>
      <input
        type="email"
        required
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      <textarea
        rows={2}
        placeholder="Delivery timeline or lab notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={submitting || items.length === 0}
        className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
      >
        {submitting ? "Submitting Quote..." : "Request Official BOM Quote"}
      </button>
    </form>
  );
}
