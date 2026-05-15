import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell, ContentPlaceholder } from "@/components/page-shell";
import { getProduct, products } from "@/lib/products";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — 產品分頁` },
          { name: "description", content: loaderData.product.shortDesc },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <PageShell title="找不到產品">
      <Link to="/products" className="text-primary underline">
        返回產品列表
      </Link>
    </PageShell>
  ),
  errorComponent: ({ error }) => (
    <PageShell title="頁面載入失敗">
      <p className="text-sm text-muted-foreground">{error.message}</p>
    </PageShell>
  ),
  component: ProductPage,
});

const sections = [
  { id: "spec", title: "規格" },
  { id: "scene", title: "適用場景" },
  { id: "limits", title: "極限尺寸" },
  { id: "method", title: "量度方法" },
  { id: "mnemonic", title: "口訣口令" },
  { id: "videos", title: "示範影片" },
  { id: "pitfalls", title: "常見伏位" },
];

function ProductPage() {
  const { product } = Route.useLoaderData();

  return (
    <PageShell title={product.name} description={product.shortDesc}>
      <div className="grid gap-8 lg:grid-cols-[200px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav className="flex flex-row gap-2 overflow-x-auto lg:flex-col lg:gap-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="space-y-10">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="mb-3 text-xl font-semibold">{s.title}</h2>
              <ContentPlaceholder note={`${s.title}內容稍後填入。`} />
            </section>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-6 text-sm">
        <Link to="/products" className="text-primary hover:underline">
          ← 返回產品列表
        </Link>
        <span className="text-muted-foreground">|</span>
        {products
          .filter((p) => p.slug !== product.slug)
          .map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="text-muted-foreground hover:text-primary"
            >
              {p.name}
            </Link>
          ))}
      </div>
    </PageShell>
  );
}
