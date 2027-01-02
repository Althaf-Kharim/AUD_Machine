import { NextResponse, connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/store/env";
import { createClient } from "@/lib/supabase/server";

// Iteration S1 smoke-test endpoint (Next.js 16 Cache Components safe via connection()).
export async function GET() {
  await connection();

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      ok: false,
      configured: false,
      message:
        "Supabase env vars are not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local (or Vercel).",
    });
  }

  try {
    const supabase = await createClient();

    const [cats, allActive, retail, quoteOnly] = await Promise.all([
      supabase.from("categories").select("id", { count: "exact", head: true }),
      supabase.from("products").select("id", { count: "exact", head: true }).eq("status", "active"),
      supabase
        .from("products")
        .select("id", { count: "exact", head: true })
        .eq("status", "active")
        .eq("pricing_mode", "retail"),
      supabase
        .from("products")
        .select("id", { count: "exact", head: true })
        .eq("status", "active")
        .eq("pricing_mode", "quote_only"),
    ]);

    const firstError = cats.error ?? allActive.error ?? retail.error ?? quoteOnly.error;
    if (firstError) {
      return NextResponse.json(
        { ok: false, configured: true, error: firstError.message },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      counts: {
        categories: cats.count ?? 0,
        active_products: allActive.count ?? 0,
        retail_products: retail.count ?? 0,
        quote_only_products: quoteOnly.count ?? 0,
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
