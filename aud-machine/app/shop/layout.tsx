import type { ReactNode } from "react";
import { StoreProvider } from "@/components/shop/StoreContext";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>;
}
