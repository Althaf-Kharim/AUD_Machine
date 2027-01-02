import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

// Next.js 16 proxy.ts (replaces deprecated middleware.ts; runs on Node.js runtime).
// Scoped strictly to store/auth/admin routes so all 23 marketing pages remain fast & static.
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    "/shop/:path*",
    "/admin/:path*",
    "/auth/:path*",
    "/api/store/:path*",
    "/api/admin/:path*",
  ],
};
