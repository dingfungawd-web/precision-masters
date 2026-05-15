import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { products } from "@/lib/products";
import {
  BookOpen,
  AlertTriangle,
  Wrench,
  ClipboardCheck,
  FileWarning,
  GraduationCap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "度尺培訓中心 — 全港最準的測量團隊" },
      {
        name: "description",
        content:
          "鋁窗、門、DF產品度尺培訓平台。產品規格、阻礙物應對、鋁通框架、Checklist 與錯誤案例庫一站集成。",
      },
    ],
  }),
  component: HomePage,
});

const sections = [
  {
    to: "/products",
    label: "門窗類型",
    desc: "鋁窗與門係 DF 產品嘅安裝對象。先識分大類同細款。",
    icon: BookOpen,
  },
  {
    to: "/nets",
    label: "DF產品分類",
    desc: "我哋真正落單嘅產品款式。按門窗配搭量度。",
    icon: BookOpen,
  },
  {
    to: "/obstacles",
    label: "阻礙物圖鑑",
    desc: "窗簾、櫃、窗花、手把等真實案例與處理方法",
    icon: AlertTriangle,
  },
  {
    to: "/frame",
    label: "鋁通框架方案",
    desc: "用鋁通料砌框避開阻礙物的標準做法",
    icon: Wrench,
  },
  {
    to: "/checklist",
    label: "度尺 Checklist",
    desc: "上門前、量度中、離場前必做檢查",
    icon: ClipboardCheck,
  },
  {
    to: "/cases",
    label: "錯誤案例庫",
    desc: "過往度錯/返工/投訴匿名教材",
    icon: FileWarning,
  },
  {
    to: "/assessment",
    label: "考核中心",
    desc: "筆試、實操試、分等級資格",
    icon: GraduationCap,
  },
] as const;

function HomePage() {
  return (
    <PageShell
      title="度尺培訓中心"
      description="目標：成為全港最準的測量團隊。本平台收錄產品知識、阻礙物應對、Checklist 與錯誤案例，配合樣板架做培訓。"
    >
      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">六大模組</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.to}
                to={s.to}
                className="group rounded-lg border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-md"
              >
                <Icon className="mb-3 h-6 w-6 text-primary" />
                <h3 className="mb-1 font-semibold group-hover:text-primary">{s.label}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">快速入口</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="rounded-md border border-border bg-card p-4 hover:border-primary"
            >
              <div className="mb-1 flex items-center justify-between">
                <span className="font-medium">{p.name}</span>
                <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  {p.category === "window"
                    ? "鋁窗"
                    : p.category === "door"
                      ? "門"
                      : "產品"}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{p.shortDesc}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
