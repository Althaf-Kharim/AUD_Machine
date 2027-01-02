// Pack S7 reference snippet: mount <AccountOrdersQuotesPanel email={user?.email ?? undefined} />
// inside components/shop/AccountClient.tsx where account sections are rendered.
import AccountOrdersQuotesPanel from "./AccountOrdersQuotesPanel";

export function renderAccountHistorySection(email?: string) {
  return <AccountOrdersQuotesPanel email={email} />;
}
