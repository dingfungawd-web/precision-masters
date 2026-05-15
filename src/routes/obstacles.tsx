import { createFileRoute } from "@tanstack/react-router";
import { PageShell, ContentPlaceholder } from "@/components/page-shell";

export const Route = createFileRoute("/obstacles")({
  head: () => ({
    meta: [
      { title: "阻礙物圖鑑 — 度尺培訓中心" },
      {
        name: "description",
        content: "窗簾、櫃子、窗花、手把等阻礙物的真實案例與處理方法。",
      },
    ],
  }),
  component: ObstaclesPage,
});

const categories = [
  { name: "窗簾 / 窗簾軌", count: 0 },
  { name: "櫃子 / 傢俬", count: 0 },
  { name: "窗花 / 鐵閘", count: 0 },
  { name: "窗把手 / 五金", count: 0 },
  { name: "冷氣機 / 渠管", count: 0 },
  { name: "其他特殊情況", count: 0 },
];

function ObstaclesPage() {
  return (
    <PageShell
      title="阻礙物圖鑑"
      description="每一類阻礙物收集真實案例：原始情況相 → 度尺草圖 → 解決方案 → 安裝後相。目標累積至少 30 個 case。"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div
            key={c.name}
            className="rounded-lg border border-border bg-card p-5"
          >
            <h3 className="mb-1 font-semibold">{c.name}</h3>
            <p className="text-sm text-muted-foreground">{c.count} 個案例</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="mb-3 text-xl font-semibold">案例詳情</h2>
        <ContentPlaceholder note="案例庫稍後逐個加入，每個案例包含：情況相、阻礙物量度、草圖、解決方案、完成相。" />
      </div>
    </PageShell>
  );
}
