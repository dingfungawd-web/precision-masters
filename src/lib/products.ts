export type ProductCategory = "window" | "door" | "net";
export type NetSubCategory = "door" | "window";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  shortDesc: string;
  /** 只用喺 category === "net" 嘅 DF 產品：分門款 / 窗款 */
  subCategory?: NetSubCategory;
}

export const products: Product[] = [
  // ===== 鋁窗（安裝對象）=====
  {
    slug: "sliding-window",
    name: "趟窗",
    category: "window",
    shortDesc: "香港最常見窗型，重點在路軌與重疊位",
  },
  {
    slug: "hk-window",
    name: "港式窗",
    category: "window",
    shortDesc: "傳統開合窗，注意手把預留位",
  },
  {
    slug: "multi-lock-window",
    name: "多點鎖窗",
    category: "window",
    shortDesc: "多鎖點五金，影響蚊網扣位",
  },
  {
    slug: "curtain-wall-window",
    name: "幕牆窗",
    category: "window",
    shortDesc: "無傳統窗框，需貼玻璃度",
  },

  // ===== 門（安裝對象）=====
  {
    slug: "old-sliding-door",
    name: "舊式趟門",
    category: "door",
    shortDesc: "傳統趟門，多見於舊樓、唐樓",
  },
  {
    slug: "twin-handle-sliding-door",
    name: "兩側把手趟門",
    category: "door",
    shortDesc: "兩邊都有把手，常見露台/廚房",
  },
  {
    slug: "big-handle-sliding-door",
    name: "大把手趟門",
    category: "door",
    shortDesc: "新式大型把手，多見於新樓落地門",
  },
  {
    slug: "folding-door",
    name: "摺門",
    category: "door",
    shortDesc: "可摺疊推開，浴室/露台常用",
  },

  // ===== DF產品分類（我哋真正落單嘅產品）=====
  // --- 門款 ---
  {
    slug: "h2-recoil-door",
    name: "H2回捲門款",
    category: "net",
    subCategory: "door",
    shortDesc: "回捲式設計，使用後自動收回（門用）",
  },
  {
    slug: "h7-sliding",
    name: "H7趟門款",
    category: "net",
    subCategory: "door",
    shortDesc: "趟門式設計，左右滑動開合",
  },
  {
    slug: "pleated",
    name: "百摺款",
    category: "net",
    subCategory: "door",
    shortDesc: "百摺式收納，適合大尺寸開口",
  },

  // --- 窗款 ---
  {
    slug: "h2-recoil-window",
    name: "H2回捲窗款",
    category: "net",
    subCategory: "window",
    shortDesc: "回捲式設計，使用後自動收回（窗用）",
  },
  {
    slug: "hinged",
    name: "掩合款",
    category: "net",
    subCategory: "window",
    shortDesc: "鉸位式開合，類似一般門扇",
  },
  {
    slug: "push",
    name: "平推款",
    category: "net",
    subCategory: "window",
    shortDesc: "平推式開合，操作直接",
  },
  {
    slug: "h2f-clear-grille-recoil",
    name: "H2F透明窗花回捲款",
    category: "net",
    subCategory: "window",
    shortDesc: "透明窗花配回捲設計，兼顧防護與外觀",
  },
  {
    slug: "pocket",
    name: "口袋款",
    category: "net",
    subCategory: "window",
    shortDesc: "收納於口袋型框內，外觀簡潔",
  },
  {
    slug: "clear-grille",
    name: "透明窗花",
    category: "net",
    subCategory: "window",
    shortDesc: "透明防護窗花，唔影響採光與視野",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getNetsBySubCategory(sub: NetSubCategory): Product[] {
  return products.filter((p) => p.category === "net" && p.subCategory === sub);
}
