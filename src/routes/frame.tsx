import { createFileRoute } from "@tanstack/react-router";
import { PageShell, ContentPlaceholder } from "@/components/page-shell";

export const Route = createFileRoute("/frame")({
  head: () => ({
    meta: [
      { title: "鋁通框架方案 — 度尺培訓中心" },
      { name: "description", content: "用鋁通料砌框避開阻礙物的標準做法與案例。" },
    ],
  }),
  component: FramePage,
});

const sections = [
  { title: "常用鋁通料規格", desc: "尺寸、料號、配對五金" },
  { title: "基本框型示範", desc: "L 框 / 口字框 / 凸字框 等" },
  { title: "阻礙物對應方案", desc: "邊種阻礙物配邊種框" },
  { title: "落單規格寫法", desc: "點樣將框寫俾廠房唔會錯" },
  { title: "案例集", desc: "真實上門案例與成品" },
];

function FramePage() {
  return (
    <PageShell
      title="鋁通框架方案"
      description="當阻礙物無法避開，需要用鋁通料砌框時的標準做法。新人最難想像的部分，這裡用案例 + 影片補足。"
    >
      <div className="space-y-6">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="mb-2 text-lg font-semibold">{s.title}</h2>
            <p className="mb-3 text-sm text-muted-foreground">{s.desc}</p>
            <ContentPlaceholder note={`${s.title}內容稍後填入。`} />
          </section>
        ))}
      </div>
    </PageShell>
  );
}
