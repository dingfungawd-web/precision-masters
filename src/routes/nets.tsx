import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { getProductsByCategory } from "@/lib/products";

export const Route = createFileRoute("/nets")({
  head: () => ({
    meta: [
      { title: "蚊網／貓網產品 — 度尺培訓中心" },
      {
        name: "description",
        content: "我哋真正落單嘅產品：蚊網與貓網。按門窗類型配搭量度。",
      },
    ],
  }),
  component: NetsPage,
});

function NetsPage() {
  const items = getProductsByCategory("net");
  return (
    <PageShell
      title="蚊網／貓網產品"
      description="呢度係我哋真正落單嘅產品。安裝對象（鋁窗／門）請去『門窗類型』頁。"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <Link
            key={p.slug}
            to="/products/$slug"
            params={{ slug: p.slug }}
            className="group rounded-lg border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-md"
          >
            <h3 className="mb-1 text-lg font-semibold group-hover:text-primary">
              {p.name}
            </h3>
            <p className="text-sm text-muted-foreground">{p.shortDesc}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
