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
  supplierSpec?: SupplierSpec; // 供應商規格資料（DF產品款式專用，舊版）
  sheetSpec?: SheetSpec; // 新版：對應 Google Sheet 14 欄結構
}

/**
 * Sheet 14 欄結構（DF產品款式專用）
 * 對應 Google Sheet：
 *  1 款式名稱（= product.name，不存）
 *  2 供應商
 *  3 安裝場景
 *  4 功能
 *  5 框色選擇
 *  6 網材選擇
 *  7 產品規格
 *  8 極限尺寸
 *  9 款式常見做法
 * 10 款式特別做法
 * 11 款式度尺口訣
 * 12 基本度尺方法
 * 13 進階度尺方法
 * 14 錯誤案例庫
 */
export interface SheetSpec {
  supplier?: string;
  scenes?: string[];
  functions?: string[];
  frameColors?: string[];
  netMaterials?: string[];
  specs?: string; // 產品規格（文字描述／可含多行）
  sizeLimit?: { max?: string; min?: string };
  commonPractices?: string[];
  specialPractices?: string[];
  measureMnemonic?: string;
  basicMeasure?: string[];
  advancedMeasure?: string[];
  errorCases?: string[];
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

  // ===== DF產品：H2F 透明窗花回卷款（供應商規格）=====
  "h2f-clear-grille-recoil": {
    intro: {
      definition:
        "H2F【安心】隱形護欄回捲紗窗：為外開窗提供「透明護欄 + 回捲紗窗」二合一防護方案。",
      appearance: "回捲紗窗 + PC 透明護欄（打釘安裝），拼框位有外裝軟護角。",
      sizeRange: "極限尺寸 W300×H350 至 W700×H1500。",
    },
    scenes: {
      buildings: ["私樓", "高層住宅"],
      rooms: ["陽台", "睡房", "書房"],
    },
    supplierSpec: {
      brand: "Hennesa 漢紗",
      productName: "H2F【安心】隱形護欄回捲紗窗",
      summary: "一款讓外開窗同時擁有「安全感」與「通透感」的防護回捲紗窗。",
      applicableWindow: "外開窗（適配把手懸空高度 ≥ 30mm 的正裝大把手；無門洞款 PC 條間距 110–130mm）",
      applicableScenes: ["陽台", "睡房", "書房"],
      colors: ["噴塗 啞光金屬灰", "噴塗 啞光棕色"],
      pricing: [
        { variant: "H2F 噴塗（玻纖網）帶門洞", positioning: "引流", price: "¥699 / m²" },
        { variant: "H2F 噴塗（玻纖網）不帶門洞", positioning: "引流", price: "¥599 / m²" },
      ],
      valuePoints: [
        { dimension: "安全", buyPoint: "透明護欄 + 牢固安裝 + 防磕碰", pitch: "看得見嘅防護，睇唔見嘅安全隱患" },
        { dimension: "美觀", buyPoint: "通透不擋景 + 窗面清爽", pitch: "安全唔犧牲顏值，風景依舊" },
        { dimension: "好用", buyPoint: "回捲順暢 + 不礙窗開啟", pitch: "每日順手一啲，生活省心一啲" },
        { dimension: "省心", buyPoint: "安裝快 + 維護易", pitch: "裝得快，用得耐，修得平" },
        { dimension: "划算", buyPoint: "技術成熟 + 二合一功能", pitch: "一份投入，兩份收穫" },
      ],
      structureFeatures: [
        "回捲紗窗與護欄分開設計，護欄打釘安裝，牢固便捷",
        "回捲部分採用 H2 系統，穩定性好",
        "拼框處外裝軟護角，防磕碰",
        "PC 透明護欄，防墜落兼不擋景",
      ],
      profileSpec: [
        { part: "網盒", faceMm: 53, thicknessMm: 64 },
        { part: "第四方型材", faceMm: 16, thicknessMm: 35 },
        { part: "把手", faceMm: 38, thicknessMm: 17 },
        { part: "滑道", faceMm: 32, thicknessMm: 35 },
      ],
      sizeLimit: { max: "W700 × H1500", min: "W300 × H350" },
      netMaterials: ["玻纖網（標配）"],
      installVariants: [
        "樣式 1 有門洞款：矮把手（拐彎把手）／側把手／正裝大把手",
        "樣式 2 無門洞款：適用把手懸空高度 ≥ 30mm 的正裝大把手，PC 條間距 110–130mm",
      ],
      measureNotes: [
        "正裝大把手：先量把手懸空高度，≥ 30mm 才可做；把手總長 < 200mm 才可製作",
        "矮／側把手：把手側邊框尺寸需 > 16mm；把手總長 < 200mm",
        "三項必量：成品寬 W、成品高 H、成品把手下口尺寸",
      ],
      orderTemplate: [
        { field: "產品名稱", value: "H2F【安心】隱形護欄回捲紗窗" },
        { field: "位置" },
        { field: "顏色", value: "啞光金屬灰 / 啞光棕色" },
        { field: "把手類型", value: "矮把手 / 側裝把手 / 正裝大把手" },
        { field: "成品寬 W" },
        { field: "成品高 H" },
        { field: "把手下口尺寸" },
        { field: "售後歸類劃分" },
        { field: "實際面積／長度" },
      ],
      troubleshooting: [
        { issue: "回捲紗回收過快", cause: "彈力過大", fix: "逆時針調節調速器，適當減小彈力" },
      ],
      customizable: { canModify: false, canRecolor: false },
    },
  },

  // ===== DF產品：口袋款（H43 滑蓋小平開紗窗 — 供應商規格）=====
  "pocket": {
    intro: {
      definition:
        "H43 滑蓋小平開紗窗：為外開窗適配內開小平開紗窗的口袋式解決方案。",
      appearance: "窄邊框、內扇 4 個護角、雙點鎖 + 密碼／鑰匙雙重鎖，配可拆天地軸。",
      sizeRange: "極限尺寸 W400×H700 至 W700×H1500。",
    },
    scenes: {
      buildings: ["私樓", "高層住宅"],
      rooms: ["陽台", "睡房", "書房", "廚房"],
    },
    supplierSpec: {
      brand: "Hennesa 漢紗",
      productName: "H43 滑蓋小平開紗窗",
      summary: "為外開窗提供內開小平開紗窗解決方案的口袋款式。",
      applicableWindow: "外開窗（適配把手座寬度 ≤ 30mm，高度 ≤ 180mm）",
      applicableScenes: ["陽台", "睡房", "書房", "廚房"],
      colors: ["噴塗 灰砂紋", "噴塗 棕砂紋", "瓷泳 星空灰絲"],
      pricing: [
        { variant: "H43 噴塗（304L）", positioning: "引流", price: "¥499 / m²" },
        { variant: "H43 瓷泳（304L）", positioning: "引流", price: "¥599 / m²" },
      ],
      valuePoints: [
        { dimension: "美觀", buyPoint: "窄邊框設計", pitch: "唔遮擋視線，提升整體家居顏值" },
        { dimension: "耐用", buyPoint: "外框＋內扇 4 個護角", pitch: "延長產品壽命，減少損壞風險" },
        { dimension: "防護", buyPoint: "雙點鎖結構", pitch: "關閉更緊密，防蚊防塵效果更好" },
        { dimension: "易用", buyPoint: "可拆天地軸快拆紗扇", pitch: "清潔方便，省時省力" },
        { dimension: "安全", buyPoint: "密碼 + 鑰匙雙重鎖", pitch: "防盜防誤開，啱有兒童或寵物嘅家庭" },
        { dimension: "適配", buyPoint: "專為外開窗設計", pitch: "解決外開窗無法裝普通紗窗嘅痛點" },
      ],
      structureFeatures: [
        "窄邊框設計，視覺通透",
        "外框及內扇均設護角（內扇 4 個）",
        "雙點鎖結構，鎖閉效果更佳",
        "可拆天地軸，紗扇快拆便清潔",
        "密碼 + 鑰匙雙重鎖，防誤開",
        "45° 拼角組角工藝",
      ],
      profileSpec: [
        { part: "原生鋁材 6063-T5（壁厚）", faceMm: 0, thicknessMm: 1.2 },
      ],
      sizeLimit: { max: "W700 × H1500", min: "W400 × H700" },
      netMaterials: ["304L 耐腐消光網（20 目，絲徑 0.18mm，網孔 1.07mm，噴塗）"],
      installVariants: [
        "副頭高度 = 80mm 或 ≥ 150mm",
        "把手座寬度 ≤ 30mm、高度 ≤ 180mm",
      ],
      measureNotes: [
        "測量方式：內徑尺寸（外開窗扇打開，窗框型材內口見光尺寸）",
        "把手左中心距窗框邊緣 C > 44mm（重要）",
        "其餘三邊安裝尺寸宜 > 24mm",
        "尺寸 F 須 ≥ 460mm，否則滑蓋推唔上去",
        "尺寸 E 須 > 220mm；E 與 F 均不含副頭尺寸",
        "把手座寬度 B < 30mm、高度 h < 180mm 提高容錯率",
        "若邊框尺寸 < 24mm，安裝外觀有影響，要事先同客人講清楚",
      ],
      orderTemplate: [
        { field: "產品名稱", value: "H43 滑蓋小平開紗窗" },
        { field: "位置" },
        { field: "顏色", value: "灰砂紋 / 棕砂紋 / 星空灰絲（瓷泳）" },
        { field: "成品寬 W" },
        { field: "成品高 H" },
        { field: "副頭高度", value: "80mm 或 ≥150mm" },
        { field: "把手座寬度 B / 高度 h" },
        { field: "尺寸 E / F" },
      ],
      troubleshooting: [
        { issue: "滑蓋推唔上去", cause: "尺寸 F < 460mm", fix: "重新核對 F 尺寸，必要時改規格或退單" },
        { issue: "外觀邊框細", cause: "邊框 < 24mm", fix: "下單前同客人講清楚外觀影響" },
      ],
      customizable: { canModify: true, canRecolor: false },
    },
  },

  // ===== DF產品：H7 趟門款（H7 全景平移紗門 — 供應商規格）=====
  "h7-sliding": {
    intro: {
      definition:
        "H7 全景平移紗門：適用於陽台、露台、花園等大開口位置嘅平移式紗門，主打高透視野同極薄外框。",
      appearance: "上方可視面 39mm、外框可視面 25mm、地軌可視面 21mm；側面僅 36mm 極薄結構，內藏式防撞膠條。",
      sizeRange: "單扇 W1500×H3000；對碰 W3000×H3000。",
    },
    scenes: {
      buildings: ["私樓", "高層住宅", "別墅／村屋"],
      rooms: ["陽台", "露台", "花園"],
    },
    supplierSpec: {
      brand: "Hennesa 漢紗",
      productName: "H7 平移紗門",
      summary: "高透防護一體、防撞升級、極薄外框嘅平移式紗門，主打陽台／露台／花園落地位。",
      applicableWindow: "平移門（單扇單軌 / 雙扇單軌對碰）",
      applicableScenes: ["陽台", "露台", "花園"],
      colors: ["噴塗 灰色", "噴塗 棕色"],
      pricing: [
        { variant: "H7 標配 20 金剛網", positioning: "主推", price: "—（以實際報價單為準）" },
        { variant: "H7 選配 30 金剛網", positioning: "升級", price: "—（以實際報價單為準）" },
      ],
      valuePoints: [
        { dimension: "高透防護", buyPoint: "20 高清金剛網（0.18 絲徑）", pitch: "全景高清視野，唔似傳統金剛網咁焗" },
        { dimension: "防撞升級", buyPoint: "內藏式防撞膠條", pitch: "美觀提升，撞門唔響都唔損" },
        { dimension: "順滑耐用", buyPoint: "歐派克上彈跳輪", pitch: "高低可調，無脫軌、無擺動" },
        { dimension: "鎖閉安心", buyPoint: "雙點鈎鎖 + LED 開關指示燈", pitch: "鎖咗未鎖咗，一眼睇到" },
        { dimension: "極薄安裝", buyPoint: "側面 36mm 極薄結構", pitch: "啱用喺淺洞口，唔搶位" },
      ],
      structureFeatures: [
        "鋁合金 6063-T6，壁厚 1.4mm",
        "高端寶高定制鎖具，雙點鈎鎖 + LED 指示燈",
        "歐派克上彈跳輪 + 不鏽鋼下軌道，承重順滑",
        "內藏式防撞膠條",
        "超低地軌（地軌可視面 21mm，寬度 36mm）",
        "安裝方式：內安 / 外安；開啟方式：單扇單軌 / 雙扇單軌（對碰）",
      ],
      profileSpec: [
        { part: "上方外框", faceMm: 39, thicknessMm: 36 },
        { part: "外框（側）", faceMm: 25, thicknessMm: 36 },
        { part: "地軌", faceMm: 21, thicknessMm: 36 },
        { part: "內扇（豎）", faceMm: 70, thicknessMm: 28 },
        { part: "內扇（橫）", faceMm: 31, thicknessMm: 36 },
      ],
      sizeLimit: { max: "單扇 W1500×H3000 / 對碰 W3000×H3000", min: "—" },
      netMaterials: [
        "標配：20 金剛網（0.18 絲徑，304 不鏽鋼，先著色後編織，防鏽防腐）",
        "選配：30 金剛網（0.3 絲徑 16 目，通風透光更好，啱有老人小朋友／寵物嘅家庭）",
      ],
      installVariants: [
        "單扇單軌（雙扇單軌時，內扇一邊會多一條收口條，安裝後可視面 85mm，厚度 36mm）",
        "雙扇單軌對碰",
        "安裝方式：內安 / 外安",
      ],
      measureNotes: [
        "測量精確到毫米，闊高各量 3 個尺寸（左中右、上中下）取最小值，再扣減 5mm 防洞口不正",
        "需打釘安裝；邊框與牆身縫隙 > 5mm 要打玻璃膠收口",
        "確認開啟方式：單軌單扇 vs 單軌對碰",
        "確認安裝方式：內安 vs 外安（影響可視面同收口）",
      ],
      orderTemplate: [
        { field: "產品名稱", value: "H7 平移紗門" },
        { field: "位置" },
        { field: "顏色", value: "灰色 / 棕色" },
        { field: "網材", value: "20 金剛網（標配）/ 30 金剛網（選配）" },
        { field: "開啟方式", value: "單扇單軌 / 雙扇單軌對碰" },
        { field: "安裝方式", value: "內安 / 外安" },
        { field: "成品寬 W" },
        { field: "成品高 H" },
      ],
      troubleshooting: [
        { issue: "上輪未頂住上軌", cause: "彈跳輪未調好", fix: "掛扇時將紗扇放入框內，順時針調節上輪直至完全彈起頂住上軌" },
        { issue: "封蓋打釘打到組角片", cause: "螺絲距離邊位太近", fix: "封蓋螺絲與上下距離 ≥ 100mm" },
        { issue: "外框見到螺絲", cause: "未做大小孔", fix: "外框螺絲必須採用大小孔 + 孔塞，表面唔可以見到螺絲" },
      ],
      customizable: { canModify: true, canRecolor: false },
    },
  },

  // ===== DF產品：H2 回捲款（H2 系列隱形回捲紗 — 供應商規格）=====
  "h2-recoil": {
    intro: {
      definition:
        "H2 系列隱形回捲紗：紗網收於卷盒內，使用時拉出、放手自動回捲，適用於門窗各種開合方式。",
      appearance: "卷盒 + 滑道 + 把手 + 第四方收口；免釘可以打膠安裝，不破壞原窗結構。",
      sizeRange: "窗單拉滑道 ≤1500（寵物網）／2900（48 目／玻纖）；門單拉滑道 ≤1500／2900；對碰加倍。",
    },
    scenes: {
      buildings: ["私樓", "高層住宅", "別墅", "服務式公寓"],
      rooms: ["陽台", "客廳", "睡房", "廚房", "書房"],
    },
    supplierSpec: {
      brand: "Hennesa 漢紗",
      productName: "H2 系列隱形回捲紗（門 / 窗）",
      summary: "適用平開、推拉、摺疊、下懸、內開內倒等門窗的高端回捲紗，主打順滑、靜音、防脫落。",
      applicableWindow: "平開門窗 / 推拉門窗 / 摺疊門窗 / 下懸窗 / 內開內倒窗",
      applicableScenes: ["陽台", "客廳", "睡房", "廚房", "書房"],
      colors: [
        "噴塗 啞光棕色",
        "噴塗 啞光白色",
        "噴塗 啞光金屬灰",
        "瓷泳 銀河瓷-星際黑絲",
        "瓷泳 銀河瓷-月光灰絲",
        "瓷泳 銀河瓷-星空灰絲",
        "瓷泳 銀河瓷-鉑灰絲",
        "改色：色本選擇",
      ],
      pricing: [
        { variant: "H2 寵物網（11×15 目）", positioning: "防護", price: "—（以實際報價單為準）" },
        { variant: "H2 pro 48 目多功能高清網", positioning: "主推", price: "—（以實際報價單為準）" },
        { variant: "H2 高定玻纖網（18×20 目）", positioning: "升級", price: "—（以實際報價單為準）" },
      ],
      valuePoints: [
        { dimension: "順滑", buyPoint: "油壓減速 + 齒輪調速專利", pitch: "回捲匀速柔和，現場風壓自行調節" },
        { dimension: "防風", buyPoint: "軌道紗網連接技術", pitch: "通過 12 級風壓測試，唔甩網" },
        { dimension: "耐用", buyPoint: "進口不鏽鋼彈簧", pitch: "10 萬次回捲不變形，國檢 20000 次開啟" },
        { dimension: "自潔", buyPoint: "卷筒出網口毛條", pitch: "出入紗時自動掃灰，唔怕黑邊" },
        { dimension: "鎖定", buyPoint: "雙傳動機械鎖", pitch: "單手開關，鎖得實又靚仔" },
        { dimension: "安裝", buyPoint: "免釘 + 背膠 + 玻璃膠", pitch: "唔破壞原窗，舊窗都裝得到" },
      ],
      structureFeatures: [
        "進口不鏽鋼彈簧（回捲 10 萬次以上不變形）",
        "油壓減速 + 齒輪調速（專利技術，可根據風壓調節）",
        "軌道紗網連接防風裝置（過 12 級風壓）",
        "雙傳動機械鎖定，單手開關",
        "卷筒出網口毛條，自潔功能",
        "曲線型芯管，避免紗網過緊變形",
        "可上下／左右／對開／網屏複合／連動多種安裝形式",
        "外側框體 4 處螺釘固定 + 兩面膠 + 玻璃膠",
      ],
      profileSpec: [
        { part: "紗窗 滑道", faceMm: 30, thicknessMm: 16 },
        { part: "紗窗 把手", faceMm: 38, thicknessMm: 18 },
        { part: "紗窗 第四方框體（可不裝）", faceMm: 15, thicknessMm: 18 },
        { part: "紗窗 卷盒（小）", faceMm: 48, thicknessMm: 40 },
        { part: "紗窗 卷盒（中）", faceMm: 51, thicknessMm: 45 },
        { part: "紗窗 卷盒（大）", faceMm: 58, thicknessMm: 52 },
        { part: "紗門 滑道", faceMm: 30, thicknessMm: 22 },
        { part: "紗門 把手", faceMm: 38, thicknessMm: 26 },
        { part: "紗門 U 型槽", faceMm: 29, thicknessMm: 27 },
        { part: "紗門 卷盒（中）", faceMm: 51, thicknessMm: 45 },
        { part: "紗門 卷盒（大）", faceMm: 58, thicknessMm: 52 },
        { part: "紗門 卷盒（特大）", faceMm: 68, thicknessMm: 62 },
      ],
      sizeLimit: {
        max: "窗對碰：卷筒 1799 × 滑道 5800（48 目／玻纖）；門對碰：卷筒 2800 × 滑道 5800",
        min: "500mm（外安／內安上下式、內安左右式 範圍 500–1799mm）",
      },
      netMaterials: [
        "寵物網 11×15 目（窗單拉 1799×1500、對碰 1799×3000；門單拉 2500×1500、對碰 2500×3000；只能側拉）",
        "48 目多功能高清網（4K 高清，0.1mm 絲徑；窗單拉 1799×2900、對碰 1799×5800；門單拉 2800×2900、對碰 2800×5800）",
        "高定玻纖網 18×20 目（細密防蟲、透光佳、抗拉強，環保無毒易清洗）",
        "美國飛佛網（玻纖 14×18 目，疏水自潔，泳池／露台用）",
      ],
      installVariants: [
        "外安裝上下式（500–1799mm，內平開／內開下懸／推拉窗）",
        "內安裝上下式（500–1799mm，外平開／外對開／推拉窗）",
        "內安裝左右式（500–1799mm，外平開／推拉窗）",
        "可單拉／對碰／網屏複合／連動",
      ],
      measureNotes: [
        "有窗洞測量：先量洞闊①再量洞高②；無窗洞測量：量窗外徑闊／高",
        "成品尺寸；洞內測量需縮 3mm 防洞口異形裝唔入",
        "把手邊最多覆蓋 30mm，防止背面細鎖扣被門框遮擋",
        "洞內測量要量左高、右高，取最小值再縮 3mm",
        "紗窗測量含邊框尺寸；把手邊需 ≥13mm，唔夠就要做三邊框",
        "精確到毫米",
      ],
      orderTemplate: [
        { field: "產品名稱", value: "H2 回捲紗（窗 / 門 / pro 48 目 / 玻纖 / 寵物網）" },
        { field: "位置" },
        { field: "顏色", value: "啞光棕／白／金屬灰；瓷泳銀河瓷系列；改色色本" },
        { field: "網材", value: "11×15 寵物網 / 48 目 4K / 18×20 玻纖 / 飛佛網" },
        { field: "卷盒規格", value: "小 / 中 / 大 / 特大" },
        { field: "安裝方式", value: "外安上下 / 內安上下 / 內安左右；單拉 / 對碰" },
        { field: "成品寬 W" },
        { field: "成品高 H" },
        { field: "把手邊覆蓋 (≤30mm)" },
        { field: "把手邊框寬 (≥13mm，否則改三邊框)" },
      ],
      troubleshooting: [
        { issue: "紗網脫軌", cause: "未使用軌道紗網連接技術 / 安裝不良", fix: "確認用 H2 防風軌道，重裝滑道與卷盒對齊" },
        { issue: "回捲速度過快／過慢", cause: "齒輪調速未調好", fix: "依現場風壓／樓層高低調節調速器" },
        { issue: "鎖扣打唔開", cause: "把手邊覆蓋超過 30mm，遮擋背面細鎖扣", fix: "重做時把手邊覆蓋控制喺 30mm 內" },
        { issue: "裝唔入洞口", cause: "洞口異形未縮尺", fix: "洞內量度時要縮 3mm" },
      ],
      customizable: { canModify: true, canRecolor: true },
    },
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

// H2 回捲款門 / 窗共用同一份供應商規格內容
const slugAliases: Record<string, string> = {
  "h2-recoil-door": "h2-recoil",
  "h2-recoil-window": "h2-recoil",
};

export function getProductContent(slug: string): ProductContent | undefined {
  return productContent[slug] ?? productContent[slugAliases[slug] ?? ""];
}
