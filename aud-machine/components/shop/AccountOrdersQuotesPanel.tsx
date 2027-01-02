"use client";

import { useEffect, useState } from "react";

type OrderRow = {
  order_ref: string;
  status: string;
  subtotal_inr: number;
  currency: string;
  created_at: string;
};

type QuoteRow = {
  quote_ref: string;
  organization: string | null;
  status: string;
  item_count: number;
  created_at: string;
};

export default function AccountOrdersQuotesPanel({ email }: { email?: string }) {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [quotes, setQuotes] = useState<QuoteRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const query = email ? `?email=${encodeURIComponent(email)}` : "";
    fetch(`/api/store/history${query}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setOrders(Array.isArray(data?.orders) ? data.orders : []);
        setQuotes(Array.isArray(data?.quotes) ? data.quotes : []);
      })
      .catch(() => {
        if (!active) return;
        setOrders([]);
        setQuotes([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [email]);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading order & BOM quote history...</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
          Retail Orders ({orders.length})
        </h3>
        {orders.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">No retail orders recorded yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {orders.map((o) => (
              <li key={o.order_ref} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="font-mono font-medium text-slate-900">{o.order_ref}</p>
                  <p className="text-xs text-slate-500">{o.status}</p>
                </div>
                <p className="font-semibold text-slate-900">INR {Number(o.subtotal_inr).toLocaleString("en-IN")}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
          BOM Quotes ({quotes.length})
        </h3>
        {quotes.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">No BOM quotes submitted yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {quotes.map((q) => (
              <li key={q.quote_ref} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="font-mono font-medium text-slate-900">{q.quote_ref}</p>
                  <p className="text-xs text-slate-500">
                    {q.organization || "Institutional BOM"} · {q.item_count} units · {q.status}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
