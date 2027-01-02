// Safe runtime environment helpers for the AUD Machine store.
// Never throws during Next.js static builds when store env vars are not yet set.

export function getSupabasePublicEnv(): { url: string; publishableKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !publishableKey) return null;
  return { url, publishableKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabasePublicEnv() !== null;
}

export function getSupabaseSecretKey(): string | null {
  const key = process.env.SUPABASE_SECRET_KEY?.trim();
  return key || null;
}

export function isSupabaseAdminConfigured(): boolean {
  return getSupabasePublicEnv() !== null && getSupabaseSecretKey() !== null;
}
