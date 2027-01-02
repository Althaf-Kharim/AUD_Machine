import { NextResponse } from "next/server";
import { generateStoreRef, validateRetailOrderItems } from "@/lib/store/orders";

export async function GET() {
  return NextResponse.json({
    ok: true,
    orders: [],
    note: "Connect Supabase server client query on store_orders when authenticated.",
  });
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
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

    let persisted = false;
    if (supabaseUrl && serviceKey) {
      try {
        const res = await fetch(`${supabaseUrl}/rest/v1/store_orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            order_ref: orderRef,
            email: body.email ?? null,
            shipping_address_id: body.shippingAddressId ?? null,
            status: "pending_payment",
            subtotal_inr: validation.subtotalInr,
            currency: "INR",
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
        orderRef,
        status: "pending_payment",
        subtotalInr: validation.subtotalInr,
        itemCount: validation.validItems.reduce((s, i) => s + i.qty, 0),
        persisted,
        message: persisted
          ? "Retail order recorded in Supabase."
          : "Retail order validated. Apply SQL migration to persist in store_orders.",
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
