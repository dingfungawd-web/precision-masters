# Google Sheet × 網站 內容同步說明

## 概念

```
Google Sheet (你輸入內容)
        ↓
Apps Script (Web App，輸出 JSON)
        ↓
網站 (每 5 分鐘 fetch 一次，render 出嚟)
```

## 一、Sheet 結構

開一個 Google Sheet，sheet 名 = product slug，例如：

- `h2-recoil-door`
- `h2-recoil-window`
- `h7-sliding-net`
- `h2f-net`
- `pocket-net`
- `transparent-net`
- `pleated-net`
- `swing-net`
- `pushpull-net`

每個 sheet 用 **兩欄格式** (Key | Value)：

| Key | Value |
|---|---|
| intro.definition | H2 回捲門款，配 H2 鋁通框架，可大幅度回捲收納… |
| intro.appearance | 鋁通主體 + 收捲箱，把手可選圓形或長形 |
| intro.sizeRange | 闊 600–1500mm / 高 800–2400mm |
| scenes.buildings | 私樓\|公屋\|村屋 |
| scenes.rooms | 大門\|廚房門\|露台門 |
| hardware | 不銹鋼鉸位\|磁石收口\|可調式底軌 |
| measureKeys | 度淨闊度減 5mm\|頂部要留 80mm 收捲位\|地台斜度 < 3mm |
| netPairing | 標準聚酯網\|加密防小昆蟲網\|寵物加強網 |
| frameTrigger | 雲石/瓷磚牆\|外露螺絲位\|彎曲牆面 |
| pitfalls | 收捲箱未夠位\|底軌與門檻衝突\|外露螺絲鬆動 |
| obstacles | 冷氣機\|窗花\|防盜閘 |

**規則**：
- 多個值用 `|` 分隔（例：`私樓|公屋|村屋`）
- Key 用 dot notation（`intro.definition`、`scenes.buildings`）
- 空格 / 空行會自動忽略
- 改完即時生效（網站 5 分鐘內 refresh）

## 二、Apps Script 部署

1. 喺 Sheet 頂部 menu：**Extensions → Apps Script**
2. 將以下 code 貼入去（覆蓋 default）：

```javascript
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = {};

  ss.getSheets().forEach(sheet => {
    const slug = sheet.getName().trim();
    if (!slug || slug.startsWith('_')) return; // 用 _ 開頭嘅 sheet 跳過

    const rows = sheet.getDataRange().getValues();
    const content = {};

    rows.forEach(row => {
      const key = String(row[0] || '').trim();
      const val = String(row[1] || '').trim();
      if (!key || !val) return;

      const parts = val.includes('|')
        ? val.split('|').map(s => s.trim()).filter(Boolean)
        : val;

      setDeep(content, key, parts);
    });

    result[slug] = content;
  });

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function setDeep(obj, path, value) {
  const keys = path.split('.');
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (!cur[keys[i]] || typeof cur[keys[i]] !== 'object') cur[keys[i]] = {};
    cur = cur[keys[i]];
  }
  cur[keys[keys.length - 1]] = value;
}
```

3. 按 **Deploy → New deployment**
4. Type 揀 **Web app**
5. Execute as：**Me**
6. Who has access：**Anyone**（必須，否則網站攞唔到）
7. 按 **Deploy**，授權 Google 帳號
8. **Copy 個 Web app URL**（樣式：`https://script.google.com/macros/s/AKfyc.../exec`）

## 三、將 URL 加入網站

將個 URL 貼俾我，我會幫你設定成 secret `GOOGLE_SHEET_URL`，網站就會自動 fetch。

## 四、測試

直接喺瀏覽器打開個 Web app URL，應該見到 JSON 例如：

```json
{
  "h2-recoil-door": {
    "intro": {
      "definition": "...",
      "appearance": "...",
      "sizeRange": "..."
    },
    "scenes": {
      "buildings": ["私樓", "公屋"],
      "rooms": ["大門", "廚房門"]
    }
  }
}
```

見到 JSON 就 OK。
