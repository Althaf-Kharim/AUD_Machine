# Safe StorefrontClient Polish (TypeScript-clean)

Instead of accessing `c.count` or `c.product_count` on `CategoryNode` / `StoreCategory` (which caused `TS2339`), compute a map from `products`:

```tsx
const categoryCounts = useMemo(() => {
  const counts = new Map<string, number>();
  for (const p of products) {
    const key = p.category_slug ?? p.category_id ?? "";
    if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}, [products]);
```

And for sticky header spacing on the `/shop` hero:
- Use `pt-20 sm:pt-24` (or `scroll-mt-24`) on the hero container so `AUD MACHINE HARDWARE CATALOGUE` clears the sticky header.
