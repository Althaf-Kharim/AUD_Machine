import { NextResponse } from "next/server";
import { generateStoreRef, validateQuoteItems } from "@/lib/store/orders";

export async function GET() {
  return NextResponse.json({
    ok: true,
    quotes: [],
    note: "Connect Supabase server client query on store_quotes when authenticated.",
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      items?: unknown;
      organization?: string;
      contactName?: string;
      email?: string;
      phone?: string;
      notes?: string;
    };

    const validation = validateQuoteItems(body.items);
    if (!validation.ok) {
      return NextResponse.json({ ok: false, error: validation.error }, { status: 400 });
    }

    const quoteRef = generateStoreRef("AUD-Q");
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

    let persisted = false;
    if (supabaseUrl && serviceKey) {
      try {
        const res = await fetch(`${supabaseUrl}/rest/v1/store_quotes`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            quote_ref: quoteRef,
            organization: body.organization ?? null,
            contact_name: body.contactName ?? null,
            email: body.email ?? null,
            phone: body.phone ?? null,
            notes: body.notes ?? null,
            status: "pending_quote",
            item_count: validation.itemCount,
          }),
        });
        persisted = res.ok;
      } catch {
        persisted = false;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        quoteRef,
        status: "pending_quote",
        itemCount: validation.itemCount,
        persisted,
        message: persisted
          ? "BOM quote recorded in Supabase."
          : "Quote payload validated. Apply SQL migration to persist in store_quotes.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload for quote submission." },
      { status: 400 }
    );
  }
}
