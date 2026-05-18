import { useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell, ContentPlaceholder } from "@/components/page-shell";
import { getProduct, products, type ProductCategory } from "@/lib/products";
import { getProductContent, type ProductContent } from "@/lib/product-content";
import { getSheetContentForSlug } from "@/lib/sheet-content.functions";

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    const baseContent = getProductContent(params.slug);
    const sheetOverride = await getSheetContentForSlug({ data: { slug: params.slug } });
    const content: ProductContent | undefined = sheetOverride
      ? { ...(baseContent ?? {}), ...sheetOverride }
      : baseContent;
    return { product, content };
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

// 鋁窗 / 門類用嘅 sections
const sceneSections = [
  { id: "intro", title: "產品簡介" },
  { id: "scenes", title: "常見使用場景" },
  { id: "subtypes", title: "窗款細分" },
  { id: "hardware", title: "五金與配件" },
  { id: "obstacles", title: "現場常見阻礙物" },
  { id: "measure", title: "度尺重點" },
  { id: "net", title: "蚊網/貓網配搭" },
  { id: "frame", title: "鋁通框架介入時機" },
  { id: "pitfalls", title: "常見伏位" },
];

// DF 產品（net）用嘅 sections — 對應 Google Sheet 14 欄
const netSections = [
  { id: "overview", title: "款式概覽" },
  { id: "options", title: "框色 / 網材選擇" },
  { id: "specs", title: "產品規格" },
  { id: "practices", title: "常見做法 / 特別做法" },
  { id: "mnemonic", title: "度尺口訣" },
  { id: "measure-basic", title: "基本度尺方法" },
  { id: "measure-advanced", title: "進階度尺方法" },
  { id: "errors", title: "錯誤案例庫" },
  { id: "decision", title: "決策樹／流程圖" },
  { id: "supplier", title: "供應商規格（舊版）" },
];

function ProductPage() {
  const { product, content } = Route.useLoaderData();
  const isNet = product.category === "net";
  const sections = isNet ? netSections : sceneSections;

  return (
    <PageShell title={product.name} description={product.shortDesc}>
      <CategoryTag category={product.category} />
      <PairingBanner category={product.category} />
      <div className="mt-6 grid gap-8 lg:grid-cols-[200px_1fr]">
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
          {isNet ? <NetProductSections c={content} /> : <SceneProductSections c={content} />}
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

function SceneProductSections({ c }: { c?: ProductContent }) {
  return (
    <>
      <Section id="intro" title="產品簡介"><Intro c={c} /></Section>
      <Section id="scenes" title="常見使用場景"><Scenes c={c} /></Section>
      <Section id="subtypes" title="窗款細分"><SubTypes c={c} /></Section>
      <Section id="hardware" title="五金與配件">
        <BulletList items={c?.hardware} note="五金資料稍後填入。" />
      </Section>
      <Section id="obstacles" title="現場常見阻礙物"><ObstaclesBlock c={c} /></Section>
      <Section id="measure" title="度尺重點">
        <BulletList items={c?.measureKeys} note="度尺重點稍後填入。" />
      </Section>
      <Section id="net" title="蚊網/貓網配搭">
        <BulletList items={c?.netPairing} note="配搭重點稍後填入。" />
      </Section>
      <Section id="frame" title="鋁通框架介入時機"><FrameBlock c={c} /></Section>
      <Section id="pitfalls" title="常見伏位">
        <BulletList items={c?.pitfalls} note="伏位案例稍後整理。" />
      </Section>
    </>
  );
}

function NetProductSections({ c }: { c?: ProductContent }) {
  const s = c?.sheetSpec;
  return (
    <>
      <Section id="overview" title="款式概覽">
        <div className="space-y-3 rounded-lg border border-border bg-card p-5 text-sm">
          {s?.supplier ? <Field label="供應商" value={s.supplier} /> : null}
          {s?.scenes?.length ? <TagRow label="安裝場景" items={s.scenes} /> : null}
          {s?.functions?.length ? <TagRow label="功能" items={s.functions} /> : null}
          {!s?.supplier && !s?.scenes?.length && !s?.functions?.length ? (
            <ContentPlaceholder note="請喺 Google Sheet 填入：供應商 / 安裝場景 / 功能。" />
          ) : null}
        </div>
      </Section>

      <Section id="options" title="框色 / 網材選擇">
        <div className="grid gap-3 md:grid-cols-2">
          <OptionCard title="框色選擇" items={s?.frameColors} />
          <OptionCard title="網材選擇" items={s?.netMaterials} />
        </div>
      </Section>

      <Section id="specs" title="產品規格">
        <div className="space-y-3">
          {s?.specs ? (
            <div className="whitespace-pre-line rounded-lg border border-border bg-card p-5 text-sm">
              {s.specs}
            </div>
          ) : (
            <ContentPlaceholder note="產品規格稍後填入 sheet。" />
          )}
          {s?.sizeLimit && (s.sizeLimit.max || s.sizeLimit.min) ? (
            <div className="rounded-lg border border-border bg-card p-5 text-sm space-y-2">
              <h3 className="text-sm font-semibold">極限尺寸</h3>
              {s.sizeLimit.max ? <Field label="最大" value={s.sizeLimit.max} /> : null}
              {s.sizeLimit.min ? <Field label="最小" value={s.sizeLimit.min} /> : null}
            </div>
          ) : null}
        </div>
      </Section>

      <Section id="practices" title="常見做法 / 特別做法">
        <div className="grid gap-3 md:grid-cols-2">
          <PracticeCard title="款式常見做法" items={s?.commonPractices} tone="default" />
          <PracticeCard title="款式特別做法" items={s?.specialPractices} tone="accent" />
        </div>
      </Section>

      <Section id="mnemonic" title="度尺口訣">
        {s?.measureMnemonic ? (
          <div className="rounded-lg border-2 border-primary bg-primary/5 p-5 text-base font-medium">
            {s.measureMnemonic}
          </div>
        ) : (
          <ContentPlaceholder note="口訣稍後填入 sheet。" />
        )}
      </Section>

      <Section id="measure-basic" title="基本度尺方法">
        <BulletList items={s?.basicMeasure} note="基本度尺方法稍後填入 sheet。" />
      </Section>

      <Section id="measure-advanced" title="進階度尺方法">
        <BulletList items={s?.advancedMeasure} note="進階度尺方法稍後填入 sheet。" />
      </Section>

      <Section id="errors" title="錯誤案例庫">
        {s?.errorCases?.length ? (
          <ul className="space-y-2">
            {s.errorCases.map((e) => (
              <li
                key={e}
                className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm"
              >
                <span className="mr-2 font-semibold text-destructive">⚠</span>
                {e}
              </li>
            ))}
          </ul>
        ) : (
          <ContentPlaceholder note="錯誤案例稍後整理。" />
        )}
      </Section>

      <Section id="decision" title="決策樹／流程圖">
        <DecisionTree c={c} />
      </Section>

      <Section id="supplier" title="供應商規格（舊版）">
        <SupplierSpecBlock c={c} />
      </Section>
    </>
  );
}

function OptionCard({ title, items }: { title: string; items?: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5 text-sm">
      <h3 className="mb-2 text-sm font-semibold">{title}</h3>
      {items?.length ? (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => (
            <span key={it} className="rounded bg-muted px-2 py-0.5 text-xs">
              {it}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">未填</p>
      )}
    </div>
  );
}

function PracticeCard({
  title,
  items,
  tone,
}: {
  title: string;
  items?: string[];
  tone: "default" | "accent";
}) {
  return (
    <div
      className={
        tone === "accent"
          ? "rounded-lg border border-primary/30 bg-primary/5 p-5"
          : "rounded-lg border border-border bg-card p-5"
      }
    >
      <h3 className="mb-2 text-sm font-semibold">{title}</h3>
      {items?.length ? (
        <ul className="space-y-1.5 text-sm">
          {items.map((it) => (
            <li key={it} className="flex gap-2">
              <span className="text-muted-foreground">•</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-muted-foreground">未填</p>
      )}
    </div>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Intro({ c }: { c?: ProductContent }) {
  if (!c?.intro) return <ContentPlaceholder note="產品簡介稍後填入。" />;
  return (
    <div className="space-y-3 rounded-lg border border-border bg-card p-5 text-sm">
      <Field label="定義" value={c.intro.definition} />
      <Field label="外觀特徵" value={c.intro.appearance} />
      <Field label="常見尺寸" value={c.intro.sizeRange} />
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[80px_1fr] gap-3">
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </div>
  );
}

function Scenes({ c }: { c?: ProductContent }) {
  if (!c?.scenes) return <ContentPlaceholder note="場景資料稍後填入。" />;
  return (
    <div className="space-y-3 rounded-lg border border-border bg-card p-5 text-sm">
      <TagRow label="樓宇類型" items={c.scenes.buildings} />
      <TagRow label="房間位置" items={c.scenes.rooms} />
      {c.scenes.era ? <Field label="年代特徵" value={c.scenes.era} /> : null}
    </div>
  );
}

function TagRow({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="grid grid-cols-[80px_1fr] gap-3">
      <span className="text-muted-foreground">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <span
            key={it}
            className="rounded bg-muted px-2 py-0.5 text-xs text-foreground"
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

function SubTypes({ c }: { c?: ProductContent }) {
  if (!c?.subTypes?.length)
    return <ContentPlaceholder note="窗款細分稍後填入。" />;
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {c.subTypes.map((s) => (
        <div key={s.name} className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-1 font-semibold">{s.name}</h3>
          <p className="mb-2 text-sm text-muted-foreground">{s.desc}</p>
          {s.handle ? (
            <p className="text-xs">
              <span className="text-muted-foreground">把手：</span>
              {s.handle}
            </p>
          ) : null}
          {s.notes?.length ? (
            <ul className="mt-2 list-inside list-disc space-y-0.5 text-xs text-muted-foreground">
              {s.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function ObstaclesBlock({ c }: { c?: ProductContent }) {
  if (!c?.obstacles?.length)
    return <ContentPlaceholder note="阻礙物清單稍後填入。" />;
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <ul className="grid gap-2 text-sm sm:grid-cols-2">
        {c.obstacles.map((o) => (
          <li key={o} className="flex gap-2">
            <span className="text-muted-foreground">•</span>
            <span>{o}</span>
          </li>
        ))}
      </ul>
      <Link
        to="/obstacles"
        className="mt-4 inline-block text-sm text-primary hover:underline"
      >
        詳細處理方法 → 阻礙物圖鑑
      </Link>
    </div>
  );
}

function FrameBlock({ c }: { c?: ProductContent }) {
  if (!c?.frameTrigger?.length)
    return <ContentPlaceholder note="鋁通框架介入時機稍後填入。" />;
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <ul className="space-y-2 text-sm">
        {c.frameTrigger.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-muted-foreground">•</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Link
        to="/frame"
        className="mt-4 inline-block text-sm text-primary hover:underline"
      >
        標準做法 → 鋁通框架方案
      </Link>
    </div>
  );
}

function DecisionTree({ c }: { c?: ProductContent }) {
  const [path, setPath] = useState<string[]>(["start"]);
  const [result, setResult] = useState<string | null>(null);
  const nodes = c?.decisionTree;

  if (!nodes?.length)
    return <ContentPlaceholder note="決策樹流程稍後填入。" />;

  const reset = () => {
    setPath(["start"]);
    setResult(null);
  };

  return (
    <div className="space-y-3">
      {path.map((nodeId, idx) => {
        const node = nodes.find((n) => n.id === nodeId);
        if (!node) return null;
        const answered = idx < path.length - 1 || result !== null;
        return (
          <div
            key={`${nodeId}-${idx}`}
            className="rounded-lg border border-border bg-card p-4"
          >
            <div className="mb-2 text-xs text-muted-foreground">
              步驟 {idx + 1}
            </div>
            <div className="mb-3 font-medium">{node.question}</div>
            <div className="flex flex-wrap gap-2">
              {node.options.map((opt) => (
                <button
                  key={opt.answer}
                  disabled={answered}
                  onClick={() => {
                    if (opt.next) {
                      setPath([...path.slice(0, idx + 1), opt.next]);
                      setResult(null);
                    } else if (opt.result) {
                      setPath(path.slice(0, idx + 1));
                      setResult(opt.result);
                    }
                  }}
                  className="rounded-md border border-border px-3 py-1.5 text-sm transition-colors hover:border-primary hover:bg-accent disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-transparent"
                >
                  {opt.answer}
                </button>
              ))}
            </div>
          </div>
        );
      })}
      {result ? (
        <div className="rounded-lg border-2 border-primary bg-primary/5 p-4">
          <div className="mb-1 text-xs font-semibold text-primary">建議方案</div>
          <div className="text-sm">{result}</div>
        </div>
      ) : null}
      {(path.length > 1 || result) && (
        <button
          onClick={reset}
          className="text-sm text-muted-foreground hover:text-primary"
        >
          ↺ 重新開始
        </button>
      )}
    </div>
  );
}

function SupplierSpecBlock({ c }: { c?: ProductContent }) {
  const s = c?.supplierSpec;
  if (!s) return <ContentPlaceholder note="供應商規格資料稍後補上。" />;
  return (
    <div className="space-y-4">
      {(s.brand || s.productName || s.summary) && (
        <div className="rounded-lg border border-border bg-card p-5 text-sm">
          {s.brand ? <Field label="品牌" value={s.brand} /> : null}
          {s.productName ? <Field label="產品名稱" value={s.productName} /> : null}
          {s.summary ? (
            <p className="mt-2 text-muted-foreground">{s.summary}</p>
          ) : null}
        </div>
      )}

      {(s.applicableWindow || s.applicableScenes?.length || s.colors?.length) && (
        <div className="rounded-lg border border-border bg-card p-5 text-sm space-y-3">
          {s.applicableWindow ? <Field label="適用窗型" value={s.applicableWindow} /> : null}
          {s.applicableScenes?.length ? <TagRow label="適用場景" items={s.applicableScenes} /> : null}
          {s.colors?.length ? <TagRow label="顏色／表面" items={s.colors} /> : null}
        </div>
      )}

      {s.pricing?.length ? (
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-3 text-sm font-semibold">定位定價</h3>
          <SpecTable
            headers={["款式", "定位", "價格"]}
            rows={s.pricing.map((p) => [p.variant, p.positioning, p.price])}
          />
        </div>
      ) : null}

      {s.valuePoints?.length ? (
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-3 text-sm font-semibold">產品價值點</h3>
          <SpecTable
            headers={["維度", "客戶買點", "一句話打動客戶"]}
            rows={s.valuePoints.map((v) => [v.dimension, v.buyPoint, v.pitch])}
          />
        </div>
      ) : null}

      {s.structureFeatures?.length ? (
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-3 text-sm font-semibold">結構特色</h3>
          <ul className="space-y-1.5 text-sm">
            {s.structureFeatures.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-muted-foreground">•</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {s.profileSpec?.length ? (
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-3 text-sm font-semibold">型材參數</h3>
          <SpecTable
            headers={["部位", "可視面 (mm)", "厚度 (mm)"]}
            rows={s.profileSpec.map((p) => [p.part, String(p.faceMm), String(p.thicknessMm)])}
          />
        </div>
      ) : null}

      {s.sizeLimit ? (
        <div className="rounded-lg border border-border bg-card p-5 text-sm space-y-2">
          <h3 className="text-sm font-semibold">極限尺寸</h3>
          <Field label="最大" value={s.sizeLimit.max} />
          <Field label="最小" value={s.sizeLimit.min} />
        </div>
      ) : null}

      {s.netMaterials?.length ? (
        <div className="rounded-lg border border-border bg-card p-5 text-sm">
          <TagRow label="適配紗網" items={s.netMaterials} />
        </div>
      ) : null}

      {s.installVariants?.length ? (
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-3 text-sm font-semibold">產品樣式</h3>
          <ul className="space-y-1.5 text-sm">
            {s.installVariants.map((v) => (
              <li key={v} className="flex gap-2">
                <span className="text-muted-foreground">•</span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {s.measureNotes?.length ? (
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-3 text-sm font-semibold">安裝測量重點</h3>
          <ul className="space-y-1.5 text-sm">
            {s.measureNotes.map((m) => (
              <li key={m} className="flex gap-2">
                <span className="text-muted-foreground">•</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {s.orderTemplate?.length ? (
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-3 text-sm font-semibold">下單模板</h3>
          <SpecTable
            headers={["欄位", "預設／範例"]}
            rows={s.orderTemplate.map((o) => [o.field, o.value ?? "—"])}
          />
        </div>
      ) : null}

      {s.troubleshooting?.length ? (
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-3 text-sm font-semibold">常見異常處理</h3>
          <SpecTable
            headers={["異常項目", "原因", "處理方法"]}
            rows={s.troubleshooting.map((t) => [t.issue, t.cause, t.fix])}
          />
        </div>
      ) : null}

      {s.customizable ? (
        <div className="rounded-lg border border-border bg-card p-5 text-sm space-y-2">
          <Field label="可改制" value={s.customizable.canModify ? "可" : "否"} />
          <Field label="可改色" value={s.customizable.canRecolor ? "可" : "否"} />
        </div>
      ) : null}
    </div>
  );
}

function SpecTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-border">
            {headers.map((h) => (
              <th key={h} className="px-2 py-2 text-left text-xs font-semibold text-muted-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border/50 last:border-0">
              {r.map((cell, j) => (
                <td key={j} className="px-2 py-2 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BulletList({ items, note }: { items?: string[]; note: string }) {
  if (!items?.length) return <ContentPlaceholder note={note} />;
  return (
    <ul className="space-y-2 rounded-lg border border-border bg-card p-5 text-sm">
      {items.map((it) => (
        <li key={it} className="flex gap-2">
          <span className="text-muted-foreground">•</span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

const categoryLabel: Record<ProductCategory, string> = {
  window: "鋁窗（安裝對象）",
  door: "門（安裝對象）",
  net: "產品",
};

function CategoryTag({ category }: { category: ProductCategory }) {
  return (
    <div className="mb-3">
      <span className="inline-block rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
        {categoryLabel[category]}
      </span>
    </div>
  );
}

function PairingBanner({ category }: { category: ProductCategory }) {
  if (category === "net") {
    return (
      <div className="rounded-lg border border-border bg-card p-4 text-sm">
        <span className="text-muted-foreground">安裝對象：</span>
        <Link to="/products" className="text-primary hover:underline">
          鋁窗 / 門類型
        </Link>
        <span className="text-muted-foreground">　·　度尺前先確認場地分類。</span>
      </div>
    );
  }
  const nets = products.filter((p) => p.category === "net");
  return (
    <div className="rounded-lg border border-border bg-card p-4 text-sm">
      <span className="text-muted-foreground">對應產品配搭：</span>
      <span className="ml-1 inline-flex flex-wrap gap-2">
        {nets.map((n) => (
          <Link
            key={n.slug}
            to="/products/$slug"
            params={{ slug: n.slug }}
            className="text-primary hover:underline"
          >
            {n.name}
          </Link>
        ))}
      </span>
    </div>
  );
}
