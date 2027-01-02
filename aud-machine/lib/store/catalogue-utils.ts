// Pure shared catalogue utilities reused by S2 storefront and S7 Admin XLSX/CSV importer.
import type { PricingMode, StockStatus } from "./types";

export function slugifyText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replaceAll("+", "-plus")
    .replaceAll("₂", "2")
    .replaceAll("×", "x")
    .replaceAll('"', "-in")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "");
}

export function normalizeAudSku(rawSku: string, productName?: string): string {
  let base = rawSku.trim().replace(/^RF-/i, "").replace(/^AUD-/i, "");
  if (productName && productName.includes("+") && !base.toLowerCase().includes("plus")) {
    const cleanName = productName.trim().toLowerCase();
    if (cleanName.includes("model b+")) base = "raspberry-pi-3-model-b-plus";
    else if (cleanName.includes("nrf24l01+")) base = "nrf24l01-plus-pa-lna";
  }
  return `AUD-${slugifyText(base).toUpperCase()}`;
}

export function cleanCellText(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/\u00a0/g, " ")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function classifyPrice(raw: unknown): {
  sellingPrice: number | null;
  pricingMode: PricingMode;
  rawPriceNote: "priced" | "blank_in_source" | "zero_in_source" | "invalid";
} {
  if (raw === null || raw === undefined || String(raw).trim() === "") {
    return { sellingPrice: null, pricingMode: "quote_only", rawPriceNote: "blank_in_source" };
  }
  const num = Number(String(raw).replace(/[₹,\s]/g, ""));
  if (!Number.isFinite(num)) {
    return { sellingPrice: null, pricingMode: "quote_only", rawPriceNote: "invalid" };
  }
  if (num <= 0) {
    return { sellingPrice: null, pricingMode: "quote_only", rawPriceNote: "zero_in_source" };
  }
  return {
    sellingPrice: Math.round(num * 100) / 100,
    pricingMode: "retail",
    rawPriceNote: "priced",
  };
}

export function computeStockStatus(
  pricingMode: PricingMode,
  stockQuantity: number,
  lowStockThreshold = 10,
): StockStatus {
  if (pricingMode === "quote_only") return "on_request";
  if (stockQuantity <= 0) return "out_of_stock";
  if (stockQuantity <= lowStockThreshold) return "low_stock";
  return "in_stock";
}

/**
 * Splits structured "Key: Value" lines (including dot-concatenated lines)
 * out of short_description so specs live in technical_specs JSONB rather than prose.
 */
export function extractSpecsFromShortDescription(raw: string): {
  specs: Record<string, string>;
  prose: string;
} {
  const cleaned = cleanCellText(raw);
  if (!cleaned || !cleaned.includes(":")) {
    return { specs: {}, prose: cleaned };
  }
  const expanded = cleaned.replace(/\.(?=[A-Z][A-Za-z0-9 /()]+:)/g, "\n");
  const lines = expanded
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const specs: Record<string, string> = {};
  const proseLines: string[] = [];

  for (const line of lines) {
    const match = /^([A-Za-z0-9][A-Za-z0-9 _/().-]{1,42}):\s*(.+)$/.exec(line);
    if (match) {
      specs[match[1].trim()] = match[2].trim();
    } else {
      proseLines.push(line);
    }
  }

  if (Object.keys(specs).length >= 2) {
    return { specs, prose: proseLines.join(" ").trim() };
  }
  return { specs: {}, prose: cleaned };
}

/**
 * Header-based column mapper (ignores blank spacer columns like old Col F).
 */
export const CATALOGUE_HEADER_ALIASES: Record<string, string[]> = {
  sku: ["sku", "product code", "item code", "aud sku"],
  legacy_sku: ["legacy_sku", "old sku", "rf sku"],
  name: ["name", "product name", "title"],
  category: ["category", "main category"],
  subcategory: ["subcategory", "sub category", "sub-category"],
  selling_price: ["selling_price", "price", "selling price", "rate"],
  mrp: ["mrp", "list price"],
  gst_rate: ["gst_rate", "gst", "tax rate"],
  hsn_code: ["hsn_code", "hsn"],
  stock_quantity: ["stock_quantity", "stock", "qty", "quantity"],
  brand: ["brand", "manufacturer"],
  short_description: ["short_description", "short description", "summary"],
  description: ["description", "full description", "details"],
  image_url: ["image_url", "image", "image url"],
  pricing_mode: ["pricing_mode", "mode"],
  status: ["status"],
};

export function mapHeaderToField(header: string): string | null {
  const norm = header.trim().toLowerCase().replace(/\s+/g, " ");
  if (!norm || norm.startsWith("unnamed")) return null;
  for (const [field, aliases] of Object.entries(CATALOGUE_HEADER_ALIASES)) {
    if (aliases.includes(norm)) return field;
  }
  return null;
}
