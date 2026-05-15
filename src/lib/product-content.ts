// 每款窗/網的詳細教學內容。先以港式窗為範本，其餘逐步補。
// 結構對應產品頁 11 個 section。

export interface SubType {
  name: string; // 例：直窗 / 橫窗 / 氣窗
  desc: string;
  handle?: string; // 把手類型
  notes?: string[];
}

export interface ProductContent {
  intro?: {
    definition: string;
    appearance: string;
    sizeRange: string;
  };
  scenes?: {
    buildings: string[]; // 樓宇類型
    rooms: string[]; // 房間位置
    era?: string; // 年代特徵
  };
  subTypes?: SubType[]; // 窗款細分
  hardware?: string[]; // 五金與配件重點
  obstacles?: string[]; // 現場常見阻礙物（短描述，連去阻礙物圖鑑）
  measureKeys?: string[]; // 度尺重點
  netPairing?: string[]; // 蚊網/貓網配搭重點
  frameTrigger?: string[]; // 鋁通框架介入時機
  pitfalls?: string[]; // 常見伏位
  decisionTree?: DecisionNode[]; // 決策樹／流程圖（多用於蚊網貓網選型）
  supplierSpec?: SupplierSpec; // 供應商規格資料（DF產品款式專用）
}

export interface SupplierSpec {
  brand?: string; // 供應商品牌
  productName?: string; // 完整產品名稱
  summary?: string; // 一句話定位
  applicableWindow?: string; // 適用窗型
  applicableScenes?: string[]; // 適用場景
  colors?: string[]; // 顏色／表面處理
  pricing?: { variant: string; positioning: string; price: string }[]; // 定價
  valuePoints?: { dimension: string; buyPoint: string; pitch: string }[]; // 價值點（市場部）
  structureFeatures?: string[]; // 結構特色
  profileSpec?: { part: string; faceMm: number; thicknessMm: number }[]; // 型材參數
  sizeLimit?: { max: string; min: string }; // 極限尺寸
  netMaterials?: string[]; // 適配紗網
  installVariants?: string[]; // 產品樣式（有門洞 / 無門洞 / 把手類型）
  measureNotes?: string[]; // 安裝測量注意
  orderTemplate?: { field: string; value?: string }[]; // 下單模板
  troubleshooting?: { issue: string; cause: string; fix: string }[]; // 常見異常
  customizable?: { canModify: boolean; canRecolor: boolean }; // 改制／改色
}

export interface DecisionNode {
  question: string; // 該節點要問的問題
  options: { answer: string; next?: string; result?: string }[]; // 答案 → 下一節點 id 或最終結果
  id: string; // 節點 id（供 next 指向）
}

export const productContent: Record<string, ProductContent> = {
  "hk-window": {
    intro: {
      definition:
        "傳統開合式鋁窗，香港最廣泛使用的窗型之一，分直窗、橫窗、氣窗三種開合方向。",
      appearance: "明顯外露窗框，單塊或多塊玻璃分割，把手在窗扇內側中央或邊位。",
      sizeRange: "單扇闊度一般 400–900mm，高度 600–1500mm，氣窗多在窗頂上方。",
    },
    scenes: {
      buildings: [
        "公屋",
        "居屋",
        "私樓（無露台）",
        "政府宿舍",
      ],
      rooms: ["客廳", "睡房", "廚房", "廁所", "走廊氣窗"],
      era: "70 年代至今普遍使用，舊樓框材較幼、五金較簡單；新樓框材較厚、密封較佳。",
    },
    subTypes: [
      {
        name: "直窗（側鉸開合）",
        desc: "窗扇以側邊為軸，向內或向外開合。",
        handle: "刁 LOCK（撥鎖把手）",
        notes: ["把手位於窗扇內側", "開合幅度大，最易撞到窗簾或窗花"],
      },
      {
        name: "橫窗（上/下懸）",
        desc: "窗扇以上邊或下邊為軸，向外推開。",
        handle: "刁 LOCK 或執手鎖",
        notes: ["開合幅度較細", "常用於廚房廁所通風"],
      },
      {
        name: "氣窗",
        desc: "位於主窗上方的細長通風窗，多為上懸或固定。",
        handle: "七字把手 或 刁 LOCK",
        notes: ["位置高，量度時要用樓梯/伸縮尺", "經常被忽略漏單"],
      },
    ],
    hardware: [
      "刁 LOCK：凸出窗扇約 30–50mm，蚊網要預避位",
      "七字把手：氣窗常用，向下拉開，凸出較少",
      "側鉸：在窗扇邊位，蚊網框要避鉸位厚度",
      "舊樓常見月牙鎖（旋轉式），五金鬆動要記低",
    ],
    obstacles: [
      "固定窗花（焊死）",
      "活動窗花（可開合，要睇開合方向）",
      "防盜窗花（密度高，影響蚊網扣位）",
      "窗簾路軌 / 窗簾盒",
      "直角窗（L 形相鄰兩面窗）",
      "把手凸出位（要計避位）",
      "窗台櫃 / 床頭頂住",
      "冷氣機 / 冷氣機架",
    ],
    measureKeys: [
      "量框內淨度（蚊網夾框）：上中下三點取最窄，左中右三點取最窄",
      "對角線量兩條，差距 > 5mm 要記低不垂直",
      "把手位要量凸出尺寸（離框面幾多 mm）",
      "氣窗單獨量度，不要與主窗合併",
      "窗花若阻擋，要量窗花與窗框之間的淨深度",
    ],
    netPairing: [
      "蚊網一般夾窗框內側，要避把手與鉸位",
      "貓網多夾玻璃位或外框，要計埋窗花間距",
      "直窗開合方向會決定蚊網扣位（左扣或右扣）",
      "氣窗蚊網多用磁吸式或固定式",
    ],
    frameTrigger: [
      "窗花太貼窗框（< 30mm），蚊網無位安裝 → 砌鋁通外框",
      "窗簾路軌頂住窗頂 → 砌延伸框避開",
      "把手凸出超過 50mm → 砌加深框預留把手位",
      "直角窗轉角位 → 砌 L 形連接框",
    ],
    pitfalls: [
      "漏量氣窗，落單後先發現要追加",
      "把手避位唔夠，安裝後撞到開唔到窗",
      "窗花活動位無記低，蚊網裝完開唔到窗花",
      "直角窗當兩個獨立窗量，轉角位漏咗",
      "舊樓窗框扭曲，淨用一個點量度導致過大",
    ],
  },

  "sliding-window": {
    intro: {
      definition:
        "趟窗（推拉窗），窗扇沿路軌左右滑動，香港舊式有露台公屋最常見窗型。",
      appearance: "兩條或以上水平路軌，窗扇可重疊。",
      sizeRange: "整窗闊度 1200–3000mm 較常見。",
    },
    scenes: {
      buildings: ["公屋", "居屋", "舊私樓", "唐樓", "村屋"],
      rooms: ["露台", "走廊"],
    },
    subTypes: [
      { name: "兩趟窗", desc: "兩塊扇，左右各一", handle: "月牙鎖／趟窗鎖" },
      { name: "三趟窗", desc: "三塊扇，中間固定或可動" },
      { name: "四趟窗", desc: "四塊扇，多用於闊窗台" },
    ],
    obstacles: [
      "窗框表面變形",
      "左右兩邊高度差嚴重",
      "鎖位會被產品摭檔",
      "窗框重疊位漏計",
      "窗簾路軌頂頭",
    ],
    measureKeys: [
      "量框內淨度，要計埋路軌厚度",
      "重疊位（兩扇相疊位）要單獨記低",
      "現有紗窗軌位置與闊度",
    ],
    pitfalls: ["漏計路軌厚度", "重疊位當淨度量", "舊軌變形未記低"],
  },

  "multi-lock-window": {
    intro: {
      definition: "多點鎖窗，把手帶動多個鎖點同時鎖緊，常見於新建私樓豪宅。",
      appearance: "把手較大型（執手式），窗扇邊位有多個鎖點凸柱。",
      sizeRange: "單扇 600–1200mm 闊，高度 1200–2400mm。",
    },
    scenes: {
      buildings: ["新私樓", "豪宅", "新居屋", "服務式公寓"],
      rooms: ["客廳", "主人房", "落地窗"],
    },
    subTypes: [
      { name: "直窗多點鎖", desc: "側鉸開合，鎖點分佈於窗扇邊", handle: "執手鎖" },
      { name: "橫窗多點鎖", desc: "上/下懸，鎖點較少" },
    ],
    obstacles: ["執手凸出大（80–120mm）", "鎖點凸柱影響蚊網扣位", "雙層玻璃較重"],
    measureKeys: [
      "把手凸出尺寸要量足",
      "標記每個鎖點凸柱位置",
      "雙層玻璃厚度（影響貓網夾位）",
    ],
    pitfalls: ["蚊網扣位撞鎖點", "把手避位唔夠", "誤當港式窗落單"],
  },

  "curtain-wall-window": {
    intro: {
      definition: "幕牆窗，玻璃直接固定於外牆結構，多數固定+局部開合。",
      appearance: "外觀無傳統窗框，玻璃連續，框料隱藏於結構內。",
      sizeRange: "落地式，高度 2400mm 以上常見。",
    },
    scenes: {
      buildings: ["新型私樓", "商廈", "服務式公寓", "酒店"],
      rooms: ["客廳", "主人房", "落地窗位"],
    },
    subTypes: [
      { name: "全固定幕牆", desc: "無開合，蚊網靠夾玻璃" },
      { name: "局部開合幕牆", desc: "局部上懸或內開，需特別量度開合扇" },
    ],
    obstacles: ["無傳統框可夾", "結構膠位", "通風口位細小", "玻璃高難度上落"],
    measureKeys: [
      "量玻璃淨闊高（夾玻璃式蚊網/貓網）",
      "結構膠位深度",
      "開合扇單獨量度",
    ],
    pitfalls: ["當普通窗量度", "漏量結構膠位", "開合扇尺寸取錯"],
  },

  "mosquito-net": {
    intro: {
      definition: "蚊網，防蚊蟲進入，一般夾於窗框內側。",
      appearance: "細網眼，黑色或灰色為主。",
      sizeRange: "按窗框內淨度製作。",
    },
    obstacles: ["把手凸出", "鎖點凸柱", "鉸位", "窗花"],
    measureKeys: ["按窗型避位", "三點度法取最窄"],
    decisionTree: [
      {
        id: "start",
        question: "現場係咩窗型？",
        options: [
          { answer: "趟窗（推拉）", next: "sliding" },
          { answer: "港式窗（直窗／橫窗／氣窗）", next: "hk" },
          { answer: "多點鎖窗", next: "multilock" },
          { answer: "幕牆窗（無傳統框）", next: "curtain" },
        ],
      },
      {
        id: "sliding",
        question: "有冇現有紗窗軌？",
        options: [
          { answer: "有，仲可以用", result: "舊軌翻新蚊網（最慳成本）" },
          { answer: "有但變形／鬆", result: "拆舊軌 → 砌鋁通框 + 新蚊網" },
          { answer: "冇紗窗軌", result: "夾框式蚊網或磁吸蚊網" },
        ],
      },
      {
        id: "hk",
        question: "把手／鉸位有冇阻礙？",
        options: [
          { answer: "把手凸 < 50mm，框夠位", result: "標準夾框蚊網（預避位）" },
          { answer: "把手凸 > 50mm 或窗花太貼", result: "砌鋁通加深框 + 蚊網" },
          { answer: "氣窗", result: "磁吸蚊網或固定式蚊網（單獨落單）" },
        ],
      },
      {
        id: "multilock",
        question: "鎖點凸柱影唔影響扣位？",
        options: [
          { answer: "影響", result: "砌鋁通避鎖點 + 蚊網" },
          { answer: "唔影響", result: "標準夾框蚊網（量足把手避位）" },
        ],
      },
      {
        id: "curtain",
        question: "係固定定開合？",
        options: [
          { answer: "固定", result: "夾玻璃式蚊網" },
          { answer: "局部開合", result: "開合扇單獨落單蚊網" },
        ],
      },
    ],
  },

  "cat-net": {
    intro: {
      definition: "貓網，防止寵物墮樓，網眼較密、線徑較粗，多夾於玻璃位或外框。",
      appearance: "粗線網，黑色為主，常加固定支柱。",
      sizeRange: "按玻璃或外框尺寸製作。",
    },
    obstacles: ["窗花", "外牆結構", "冷氣機"],
    measureKeys: ["量玻璃淨度或外框", "確認固定點位置"],
    decisionTree: [
      {
        id: "start",
        question: "客人想點裝？",
        options: [
          { answer: "夾窗框內側（唔影響外觀）", next: "inner" },
          { answer: "外牆／露台外圍（最大覆蓋）", next: "outer" },
          { answer: "齋夾玻璃位", result: "夾玻璃式貓網（適合幕牆／落地窗）" },
        ],
      },
      {
        id: "inner",
        question: "窗框深度夠唔夠（≥ 30mm）？",
        options: [
          { answer: "夠", result: "夾框式貓網 + 加固支柱" },
          { answer: "唔夠", result: "砌鋁通外框 → 再裝貓網" },
        ],
      },
      {
        id: "outer",
        question: "有冇窗花／冷氣機阻擋？",
        options: [
          { answer: "冇阻擋", result: "外牆鋁通框 + 貓網（標準做法）" },
          { answer: "有窗花", result: "窗花外掛貓網（固定於窗花上）" },
          { answer: "有冷氣機", result: "避冷氣機分段做框 + 貓網" },
        ],
      },
    ],
  },

  // ===== 門類骨架（內容稍後補）=====
  "old-sliding-door": {
    intro: {
      definition: "舊式趟門，多為單軌或雙軌鋁／鋼門，把手簡單，常見於唐樓、舊公屋、舊式廚房露台。",
      appearance: "幼框、玻璃面積大、把手細小（多為凹位拉手）。",
      sizeRange: "單扇闊 600–900mm，高度 1900–2100mm。",
    },
    scenes: { buildings: ["唐樓", "舊公屋", "舊私樓", "村屋"], rooms: ["廚房門", "露台門", "後巷門"] },
  },
  "twin-handle-sliding-door": {
    intro: {
      definition: "兩側把手趟門，門扇兩邊都有把手方便雙向開關，常見於廚房／露台。",
      appearance: "兩側對稱把手，多為直立式或圓形拉手。",
      sizeRange: "單扇闊 700–900mm。",
    },
    scenes: { buildings: ["公屋", "居屋", "私樓"], rooms: ["廚房門", "露台門"] },
  },
  "big-handle-sliding-door": {
    intro: {
      definition: "大把手趟門（新式落地門），把手大型直立、五金較重型，常見新私樓落地玻璃門。",
      appearance: "大型直立把手（300–1500mm），雙層玻璃，框料較厚。",
      sizeRange: "單扇闊 900–1500mm，高度 2100–2700mm。",
    },
    scenes: { buildings: ["新私樓", "豪宅", "服務式公寓"], rooms: ["客廳落地門", "主人房露台門"] },
  },
  "folding-door": {
    intro: {
      definition: "摺門，門扇可摺疊推到一邊，節省空間，常見浴室、廚房、細露台。",
      appearance: "多塊細扇用鉸位連接，頂底有導軌。",
      sizeRange: "整門闊 600–2400mm，每扇闊 200–400mm。",
    },
    scenes: { buildings: ["私樓", "服務式公寓"], rooms: ["浴室門", "廚房門", "細露台門"] },
  },
};

export function getProductContent(slug: string): ProductContent | undefined {
  return productContent[slug];
}
