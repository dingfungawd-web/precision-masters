import { createFileRoute } from "@tanstack/react-router";
import { PageShell, ContentPlaceholder } from "@/components/page-shell";

export const Route = createFileRoute("/assessment")({
  head: () => ({
    meta: [
      { title: "考核中心 — 度尺培訓中心" },
      { name: "description", content: "筆試、實操試、分等級資格制度。" },
    ],
  }),
  component: AssessmentPage,
});

const levels = [
  { level: "L1 — 陪同", desc: "完成基礎培訓，需老師傅陪同上門" },
  { level: "L2 — 簡單單獨", desc: "通過基本考核，可獨立處理無阻礙物的單" },
  { level: "L3 — 複雜單獨", desc: "通過進階考核，可獨立處理有阻礙物 + 鋁通框架的單" },
];

const tests = [
  { type: "筆試", desc: "睇相判斷窗型、指出阻礙物、寫出量法" },
  { type: "實操試", desc: "在樣板架前面，導師出題，現場度同畫草圖" },
];

function AssessmentPage() {
  return (
    <PageShell
      title="考核中心"
      description="過咗試先可以單獨上門。分等級制度，循序漸進。"
    >
      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">資格等級</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {levels.map((l) => (
            <div key={l.level} className="rounded-lg border border-border bg-card p-5">
              <h3 className="mb-2 font-semibold">{l.level}</h3>
              <p className="text-sm text-muted-foreground">{l.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">考核形式</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {tests.map((t) => (
            <div key={t.type} className="rounded-lg border border-border bg-card p-5">
              <h3 className="mb-2 font-semibold">{t.type}</h3>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">考題庫</h2>
        <ContentPlaceholder note="題庫稍後建立。" />
      </section>
    </PageShell>
  );
}
