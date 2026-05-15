import { Link } from "@tanstack/react-router";
import { Ruler } from "lucide-react";

const navItems: { to: string; label: string; exact?: boolean }[] = [
  { to: "/", label: "首頁", exact: true },
  { to: "/products", label: "門窗類型" },
  { to: "/nets", label: "DF產品分類" },
  { to: "/obstacles", label: "阻礙物圖鑑" },
  { to: "/frame", label: "鋁通框架" },
  { to: "/checklist", label: "度尺 Checklist" },
  { to: "/cases", label: "錯誤案例庫" },
  { to: "/assessment", label: "考核中心" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <Ruler className="h-5 w-5 text-primary" />
          <span className="font-semibold tracking-tight">度尺培訓中心</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              activeProps={{ className: "bg-accent text-accent-foreground" }}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-border px-4 py-2 md:hidden">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact }}
            activeProps={{ className: "bg-accent text-accent-foreground" }}
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
