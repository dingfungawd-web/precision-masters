import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/checklist")({
  head: () => ({
    meta: [
      { title: "度尺 Checklist — 度尺培訓中心" },
      { name: "description", content: "上門前、量度中、離場前必做檢查清單。" },
    ],
  }),
  component: ChecklistPage,
});

const phases = [
  {
    phase: "上門前",
    items: ["工具齊備（軟尺、鐳射尺、角度尺）", "確認客戶地址與單位編號", "帶足草圖紙 / iPad", "確認窗型初步資料"],
  },
  {
    phase: "到場觀察",
    items: ["影低現場全相", "識別窗型", "辨認所有阻礙物並影低", "與客戶確認需求"],
  },
  {
    phase: "量度中",
    items: ["闊度量上中下三點，取最窄", "高度量左中右三點，取最窄", "對角線量兩條驗垂直", "記錄窗台深度 / 企口位", "記錄五金位 / 鎖點"],
  },
  {
    phase: "離場前",
    items: ["草圖標清楚阻礙物位置", "如需鋁通框，畫出框型示意", "客戶簽名確認草圖", "再影一次全景相 + 草圖相"],
  },
];

function ChecklistPage() {
  return (
    <PageShell
      title="度尺 Checklist"
      description="這張清單就是培訓教材的骨架。每次上門按此操作，準確度立即提升。"
    >
      <div className="space-y-6">
        {phases.map((p) => (
          <section
            key={p.phase}
            className="rounded-lg border border-border bg-card p-6"
          >
            <h2 className="mb-4 text-lg font-semibold">{p.phase}</h2>
            <ul className="space-y-2">
              {p.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-4 w-4 flex-shrink-0 rounded border border-border" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
