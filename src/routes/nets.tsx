import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { getNetsBySubCategory, type NetSubCategory, type Product } from "@/lib/products";

export const Route = createFileRoute("/nets")({
  head: () => ({
    meta: [
      { title: "DF產品分類 — 度尺培訓中心" },
      {
        name: "description",
        content:
          "DF產品分類分為門款與窗款：門款（H2回捲門款、H7趟門款、百摺款）與窗款（H2回捲窗款、掩合款、平推款、H2F透明窗花回捲款、口袋款、透明窗花）。",
      },
    ],
  }),
  component: NetsPage,
});

function NetsPage() {
  return (
    <PageShell
      title="DF產品分類"
      description="DF 產品按安裝對象分為門款與窗款兩大類。點入款式查看供應商規格、量度重點與下單模板。"
    >
      <div className="space-y-10">
        <Section title="門款" sub="door" />
        <Section title="窗款" sub="window" />
      </div>
    </PageShell>
  );
}

function Section({ title, sub }: { title: string; sub: NetSubCategory }) {
  const items = getNetsBySubCategory(sub);
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p: Product) => (
          <Link
            key={p.slug}
            to="/products/$slug"
            params={{ slug: p.slug }}
            className="group rounded-lg border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-md"
          >
            <h3 className="mb-1 text-lg font-semibold group-hover:text-primary">{p.name}</h3>
            <p className="text-sm text-muted-foreground">{p.shortDesc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
