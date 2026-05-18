# Google Sheet × 網站 內容同步說明

## 概念

```
Google Sheet (你輸入 14 欄)
        ↓
Apps Script (Web App，輸出 JSON)
        ↓
網站 (每 5 分鐘 fetch，render 出 DF 產品頁)
```

## 一、Sheet 結構

每個 DF 產品開一個 sheet，**sheet 名 = product slug**：

- `h2-recoil-door`、`h2-recoil-window`
- `h7-sliding`、`pleated`
- `hinged`、`push`
- `h2f-clear-grille-recoil`、`pocket`、`clear-grille`

每個 sheet 用 **兩欄格式（Key | Value）**。多個值用 `|` 分隔。

### 14 欄對照表

| # | 欄位 | Sheet Key | Value 寫法 |
|---|---|---|---|
| 1 | 款式名稱 | （唔需要填，用 sheet 名做 slug；顯示名喺 `products.ts`） | — |
| 2 | 供應商 | `sheetSpec.supplier` | 文字（例：漢紗） |
| 3 | 安裝場景 | `sheetSpec.scenes` | 用 `\|` 分隔（私樓\|公屋\|村屋） |
| 4 | 功能 | `sheetSpec.functions` | `\|` 分隔（防蚊\|防墜\|防小昆蟲） |
| 5 | 框色選擇 | `sheetSpec.frameColors` | `\|` 分隔 |
| 6 | 網材選擇 | `sheetSpec.netMaterials` | `\|` 分隔 |
| 7 | 產品規格 | `sheetSpec.specs` | 多行文字，可用 Alt+Enter 換行 |
| 8 極限尺寸 (max) | `sheetSpec.sizeLimit.max` | 例：W700 × H1500 |
| 8 極限尺寸 (min) | `sheetSpec.sizeLimit.min` | 例：W300 × H350 |
| 9 | 款式常見做法 | `sheetSpec.commonPractices` | `\|` 分隔 |
| 10 | 款式特別做法 | `sheetSpec.specialPractices` | `\|` 分隔 |
| 11 | 款式度尺口訣 | `sheetSpec.measureMnemonic` | 文字（一句口訣） |
| 12 | 基本度尺方法 | `sheetSpec.basicMeasure` | `\|` 分隔 |
| 13 | 進階度尺方法 | `sheetSpec.advancedMeasure` | `\|` 分隔 |
| 14 | 錯誤案例庫 | `sheetSpec.errorCases` | `\|` 分隔 |

### Sheet 範例（H2回捲門款）

| Key | Value |
|---|---|
| sheetSpec.supplier | 漢紗 |
| sheetSpec.scenes | 私樓\|公屋\|村屋 |
| sheetSpec.functions | 防蚊\|寵物防墜\|易收納 |
| sheetSpec.frameColors | 啞白\|啞灰\|啞咖啡 |
| sheetSpec.netMaterials | 標準聚酯\|加密防小昆蟲\|寵物加強 |
| sheetSpec.specs | 網盒：53×64mm\n滑道：32×35mm\n把手：38×17mm |
| sheetSpec.sizeLimit.max | W1500 × H2400 |
| sheetSpec.sizeLimit.min | W600 × H800 |
| sheetSpec.commonPractices | 夾窗框內側\|預留收捲箱 80mm |
| sheetSpec.specialPractices | 砌鋁通避把手\|轉角位 L 形連接 |
| sheetSpec.measureMnemonic | 三點度最窄，頂留收捲位 |
| sheetSpec.basicMeasure | 量框內淨闊\|量框內淨高\|頂部預 80mm |
| sheetSpec.advancedMeasure | 對角線量兩條\|地台斜度測量\|把手凸位記低 |
| sheetSpec.errorCases | 收捲箱位唔夠導致裝唔到\|底軌與門檻衝突\|外露螺絲鬆動 |

### 規則

- Key 必須以 `sheetSpec.` 開頭，後面用 dot notation
- 多值用 `|` 分隔；空格／空行自動忽略
- 改完即時生效（網站 5 分鐘內 refresh）
- 唔需要填齊 14 欄，缺嘅會顯示「未填 / 稍後填入 sheet」

## 二、Apps Script 部署

1. Sheet 頂部 menu：**Extensions → Apps Script**
2. 將以下 code 貼入（覆蓋 default）：

```javascript
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = {};

  ss.getSheets().forEach(sheet => {
    const slug = sheet.getName().trim();
    if (!slug || slug.startsWith('_')) return;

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

3. **Deploy → New deployment** → Type：**Web app**
4. Execute as：**Me**；Who has access：**Anyone**
5. **Deploy** 後 copy **Web app URL**

## 三、將 URL 加入網站

將 URL 貼俾我，我會幫你設定 secret `GOOGLE_SHEET_URL`，網站自動 fetch。

## 四、測試

直接喺瀏覽器打開 Web app URL，應該見到例如：

```json
{
  "h2-recoil-door": {
    "sheetSpec": {
      "supplier": "漢紗",
      "scenes": ["私樓", "公屋", "村屋"],
      "functions": ["防蚊", "寵物防墜"],
      "sizeLimit": { "max": "W1500 × H2400", "min": "W600 × H800" },
      "measureMnemonic": "三點度最窄，頂留收捲位",
      "errorCases": ["收捲箱位唔夠", "底軌與門檻衝突"]
    }
  }
}
```
