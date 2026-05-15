import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { products, type ProductCategory } from "@/lib/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "門窗類型 + 產品配搭 — 度尺培訓中心" },
      {
        name: "description",
        content:
          "認識安裝對象（鋁窗 / 門）同我哋嘅產品（蚊網 / 貓網）配搭。",
      },
    ],
  }),
  component: ProductsIndex,
});

const groups: { key: ProductCategory; title: string; intro: string }[] = [
  {
    key: "window",
    title: "鋁窗類型（安裝對象）",
    intro: "蚊網／貓網裝喺鋁窗上，所以第一步要識分窗。",
  },
  {
    key: "door",
    title: "門類型（安裝對象）",
    intro: "趟門、摺門等都係常見安裝場地，五金與軌道與窗唔同。",
  },
  {
    key: "net",
    title: "我哋嘅產品（蚊網／貓網）",
    intro: "真正落單嘅產品，要按上面嘅安裝對象配搭量度。",
  },
];

function ProductsIndex() {
  return (
    <PageShell
      title="門窗類型 + 產品配搭"
      description="鋁窗同門係安裝對象（場地），蚊網／貓網先係我哋嘅產品。三層結構：大類 → 細款 → 對應產品配搭。"
    >
      <div className="space-y-10">
        {groups.map((g) => (
          <Section key={g.key} title={g.title} intro={g.intro} category={g.key} />
        ))}
      </div>
    </PageShell>
  );
}

function Section({
  title,
  intro,
  category,
}: {
  title: string;
  intro: string;
  category: ProductCategory;
}) {
  const items = products.filter((p) => p.category === category);
  return (
    <section>
      <h2 className="mb-1 text-xl font-semibold">{title}</h2>
      <p className="mb-4 text-sm text-muted-foreground">{intro}</p>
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
    </section>
  );
}
