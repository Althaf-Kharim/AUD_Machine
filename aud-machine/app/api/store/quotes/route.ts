import { NextResponse } from "next/server";
import { generateStoreRef, validateQuoteItems } from "@/lib/store/orders";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = (searchParams.get("email") ?? "").trim().toLowerCase();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({
      ok: true,
      quotes: [],
      persisted: false,
      note: "Supabase service key not configured.",
    });
  }

  const filter = email ? `&email=eq.${encodeURIComponent(email)}` : "";

  try {
    const res = await fetch(
      `${supabaseUrl}/rest/v1/store_quotes?select=id,quote_ref,organization,contact_name,email,status,item_count,created_at&order=created_at.desc&limit=25${filter}`,
      {
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
        cache: "no-store",
      }
    );

    const quotes = res.ok ? await res.json() : [];
    return NextResponse.json({
      ok: true,
      quotes: Array.isArray(quotes) ? quotes : [],
      persisted: res.ok,
    });
  } catch {
    return NextResponse.json({ ok: true, quotes: [], persisted: false });
  }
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
    const emailNormalized = body.email ? body.email.trim().toLowerCase() : null;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

    let persisted = false;
    let itemsPersisted = false;

    if (supabaseUrl && serviceKey) {
      try {
        const quoteRes = await fetch(`${supabaseUrl}/rest/v1/store_quotes`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
            Prefer: "return=representation",
          },
          body: JSON.stringify({
            quote_ref: quoteRef,
            organization: body.organization ?? null,
            contact_name: body.contactName ?? null,
            email: emailNormalized,
            phone: body.phone ?? null,
            notes: body.notes ?? null,
            status: "pending_quote",
            item_count: validation.itemCount,
          }),
        });

        if (quoteRes.ok) {
          persisted = true;
          const rows = (await quoteRes.json()) as Array<{ id?: string }>;
          const quoteId = rows?.[0]?.id;

          if (quoteId) {
            const lineItems = validation.validItems.map((item) => ({
              quote_id: quoteId,
              quote_ref: quoteRef,
              product_id: item.productId ?? null,
              sku: item.sku,
              title: item.title,
              qty: item.qty,
            }));

            const itemsRes = await fetch(`${supabaseUrl}/rest/v1/store_quote_items`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                apikey: serviceKey,
                Authorization: `Bearer ${serviceKey}`,
                Prefer: "return=minimal",
              },
              body: JSON.stringify(lineItems),
            });
            itemsPersisted = itemsRes.ok;
          }
        }
      } catch {
        persisted = false;
        itemsPersisted = false;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        quoteRef,
        status: "pending_quote",
        itemCount: validation.itemCount,
        persisted,
        itemsPersisted,
        message: persisted
          ? "BOM quote and line items recorded in Supabase."
          : "Quote payload validated. Check Supabase service key & migrations.",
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
