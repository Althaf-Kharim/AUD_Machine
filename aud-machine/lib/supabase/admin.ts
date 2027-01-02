import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getSupabasePublicEnv, getSupabaseSecretKey } from "@/lib/store/env";

// Server-only elevated client (bypasses RLS). NEVER import into Client Components.
export function createAdminClient() {
  const pub = getSupabasePublicEnv();
  const secretKey = getSupabaseSecretKey();
  if (!pub || !secretKey) {
    throw new Error(
      "Supabase admin credentials missing. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, and SUPABASE_SECRET_KEY on the server.",
    );
  }

  return createClient(pub.url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
