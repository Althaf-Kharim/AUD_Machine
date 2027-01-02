import { NextResponse } from "next/server";

export async function GET() {
  const hasUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasServiceKey = Boolean(
    process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  return NextResponse.json({
    ok: true,
    pack: "S7",
    supabaseConfigured: hasUrl && hasServiceKey,
    endpoints: [
      "/api/store/health",
      "/api/store/orders",
      "/api/store/quotes",
      "/api/store/history",
      "/api/store/wishlist",
      "/api/store/account/profile",
      "/api/store/account/addresses",
    ],
  });
}
