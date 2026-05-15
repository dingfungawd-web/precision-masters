export type ProductCategory = "window" | "net";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  shortDesc: string;
}

export const products: Product[] = [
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
  {
    slug: "mosquito-net",
    name: "蚊網",
    category: "net",
    shortDesc: "一般夾於窗框",
  },
  {
    slug: "cat-net",
    name: "貓網",
    category: "net",
    shortDesc: "一般夾到玻璃位",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
