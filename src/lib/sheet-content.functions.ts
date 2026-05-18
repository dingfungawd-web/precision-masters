import { createServerFn } from "@tanstack/react-start";
import type { ProductContent } from "./product-content";

// 簡單 in-memory cache：5 分鐘
let cache: { data: Record<string, Partial<ProductContent>>; expiresAt: number } | null = null;
const TTL_MS = 5 * 60 * 1000;

export const getSheetContent = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env.GOOGLE_SHEET_URL;
  if (!url) return {} as Record<string, Partial<ProductContent>>;

  if (cache && cache.expiresAt > Date.now()) return cache.data;

  try {
    const res = await fetch(url, { redirect: "follow" });
    if (!res.ok) {
      console.error(`Google Sheet fetch failed: ${res.status}`);
      return cache?.data ?? {};
    }
    const data = (await res.json()) as Record<string, Partial<ProductContent>>;
    cache = { data, expiresAt: Date.now() + TTL_MS };
    return data;
  } catch (err) {
    console.error("Google Sheet fetch error:", err);
    return cache?.data ?? {};
  }
});

export const getSheetContentForSlug = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string }) => data)
  .handler(async ({ data }) => {
    const url = process.env.GOOGLE_SHEET_URL;
    if (!url) return null;

    if (!cache || cache.expiresAt <= Date.now()) {
      try {
        const res = await fetch(url, { redirect: "follow" });
        if (res.ok) {
          const all = (await res.json()) as Record<string, Partial<ProductContent>>;
          cache = { data: all, expiresAt: Date.now() + TTL_MS };
        }
      } catch (err) {
        console.error("Google Sheet fetch error:", err);
      }
    }
    return cache?.data?.[data.slug] ?? null;
  });
