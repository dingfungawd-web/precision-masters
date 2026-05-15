import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { products } from "@/lib/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "產品分頁 — 度尺培訓中心" },
      { name: "description", content: "四款鋁窗 + 蚊網/貓網的規格、量法與場景說明。" },
    ],
  }),
  component: ProductsIndex,
});

function ProductsIndex() {
  const windows = products.filter((p) => p.category === "window");
  const nets = products.filter((p) => p.category === "net");

  return (
    <PageShell
      title="產品分頁"
      description="按產品分類查閱規格、極限尺寸、量度方法與示範影片。"
    >
      <Section title="鋁窗（4 款）" items={windows} />
      <div className="h-10" />
      <Section title="蚊網 / 貓網" items={nets} />
    </PageShell>
  );
}

function Section({ title, items }: { title: string; items: typeof products }) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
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
