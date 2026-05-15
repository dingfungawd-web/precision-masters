import { createFileRoute } from "@tanstack/react-router";
import { PageShell, ContentPlaceholder } from "@/components/page-shell";

export const Route = createFileRoute("/cases")({
  head: () => ({
    meta: [
      { title: "錯誤案例庫 — 度尺培訓中心" },
      { name: "description", content: "過往度錯、返工、投訴的匿名教材，最有效的學習素材。" },
    ],
  }),
  component: CasesPage,
});

const tags = [
  "漏量阻礙物",
  "尺寸量錯",
  "草圖唔清",
  "對角無量",
  "五金位漏記",
  "鋁通框錯",
  "客戶溝通失誤",
];

function CasesPage() {
  return (
    <PageShell
      title="錯誤案例庫"
      description="人睇正確示範記住 30%，睇錯誤案例記住 80%。每個案例：當時點量 → 點解錯 → 正確應該點 → 後果。"
    >
      <div className="mb-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          按錯誤類型篩選
        </h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <ContentPlaceholder note="案例稍後逐個加入。建議每月至少新增 1-2 個。" />
    </PageShell>
  );
}
