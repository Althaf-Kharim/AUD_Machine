import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = (searchParams.get("email") ?? "").trim().toLowerCase();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({
      ok: true,
      orders: [],
      quotes: [],
      persisted: false,
      note: "Supabase service key not configured; returning empty history.",
    });
  }

  const filter = email ? `&email=eq.${encodeURIComponent(email)}` : "";

  try {
    const [ordersRes, quotesRes] = await Promise.all([
      fetch(
        `${supabaseUrl}/rest/v1/store_orders?select=order_ref,status,subtotal_inr,currency,created_at&order=created_at.desc&limit=25${filter}`,
        {
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
          },
          cache: "no-store",
        }
      ),
      fetch(
        `${supabaseUrl}/rest/v1/store_quotes?select=quote_ref,organization,status,item_count,created_at&order=created_at.desc&limit=25${filter}`,
        {
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
          },
          cache: "no-store",
        }
      ),
    ]);

    const orders = ordersRes.ok ? await ordersRes.json() : [];
    const quotes = quotesRes.ok ? await quotesRes.json() : [];

    return NextResponse.json({
      ok: true,
      orders: Array.isArray(orders) ? orders : [],
      quotes: Array.isArray(quotes) ? quotes : [],
      persisted: ordersRes.ok && quotesRes.ok,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      orders: [],
      quotes: [],
      persisted: false,
    });
  }
}
