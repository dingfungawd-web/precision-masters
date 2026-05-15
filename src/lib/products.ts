export type ProductCategory = "window" | "door" | "net";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  shortDesc: string;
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

  // ===== 產品（我哋裝上去嘅嘢）=====
  {
    slug: "mosquito-net",
    name: "蚊網",
    category: "net",
    shortDesc: "防蚊蟲，一般夾於窗框／門框",
  },
  {
    slug: "cat-net",
    name: "貓網",
    category: "net",
    shortDesc: "防寵物墮樓，多夾玻璃位或外框",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}
