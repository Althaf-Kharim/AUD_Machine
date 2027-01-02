import { NextResponse } from "next/server";
import { generateStoreRef, validateRetailOrderItems } from "@/lib/store/orders";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = (searchParams.get("email") ?? "").trim().toLowerCase();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({
      ok: true,
      orders: [],
      persisted: false,
      note: "Supabase service key not configured.",
    });
  }

  const filter = email ? `&email=eq.${encodeURIComponent(email)}` : "";

  try {
    const res = await fetch(
      `${supabaseUrl}/rest/v1/store_orders?select=id,order_ref,email,status,subtotal_inr,currency,created_at&order=created_at.desc&limit=25${filter}`,
      {
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
        cache: "no-store",
      }
    );

    const orders = res.ok ? await res.json() : [];
    return NextResponse.json({
      ok: true,
      orders: Array.isArray(orders) ? orders : [],
      persisted: res.ok,
    });
  } catch {
    return NextResponse.json({ ok: true, orders: [], persisted: false });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      items?: unknown;
      email?: string;
      shippingAddressId?: string;
    };

    const validation = validateRetailOrderItems(body.items);
    if (!validation.ok) {
      return NextResponse.json({ ok: false, error: validation.error }, { status: 400 });
    }

    const orderRef = generateStoreRef("AUD-O");
    const emailNormalized = body.email ? body.email.trim().toLowerCase() : null;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

    let persisted = false;
    let itemsPersisted = false;

    if (supabaseUrl && serviceKey) {
      try {
        const orderRes = await fetch(`${supabaseUrl}/rest/v1/store_orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
            Prefer: "return=representation",
          },
          body: JSON.stringify({
            order_ref: orderRef,
            email: emailNormalized,
            shipping_address_id: body.shippingAddressId ?? null,
            status: "pending_payment",
            subtotal_inr: validation.subtotalInr,
            currency: "INR",
          }),
        });

        if (orderRes.ok) {
          persisted = true;
          const rows = (await orderRes.json()) as Array<{ id?: string }>;
          const orderId = rows?.[0]?.id;

          if (orderId) {
            const lineItems = validation.validItems.map((item) => ({
              order_id: orderId,
              product_id: item.productId ?? null,
              sku: item.sku ?? "AUD-SKU",
              title: item.title ?? "Hardware Item",
              qty: item.qty,
              unit_price_inr: item.unitPriceInr,
              pricing_mode: item.pricingMode ?? "retail",
            }));

            const itemsRes = await fetch(`${supabaseUrl}/rest/v1/store_order_items`, {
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
        orderRef,
        status: "pending_payment",
        subtotalInr: validation.subtotalInr,
        itemCount: validation.validItems.reduce((s, i) => s + i.qty, 0),
        persisted,
        itemsPersisted,
        message: persisted
          ? "Retail order and line items recorded in Supabase."
          : "Retail order validated. Check Supabase service key & migrations.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload for order submission." },
      { status: 400 }
    );
  }
}
