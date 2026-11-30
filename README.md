# Google AI 摘要轉 Markdown（google-ai-to-md）

[中文說明](#google-ai-摘要轉-markdown) · [English](#google-ai-overview-to-markdown)

---

# Google AI 摘要轉 Markdown

在 Google 搜尋頁把 **AI 摘要（AI Overview）** 轉成結構清楚的 Markdown，一鍵下載 `.md` 檔，並同時複製到剪貼簿。適合貼進 Obsidian、Notion 或其他本機筆記工具。

<!-- TODO: add screenshot of a Google Search AI Overview with the 「儲存為 MD」 button in the action bar -->

## 功能特色

- **自動偵測並插入按鈕**：當搜尋結果出現標題為「AI 摘要」或「AI Overview」的區塊時，擴充功能會在卡片的操作列（例如複製、分享、讚）旁加入「儲存為 MD」按鈕。若找不到操作列，按鈕會改加在卡片底部。
- **保留基本 Markdown 結構**：轉換時會處理標題（`h1`–`h3` 對應 `#`–`###`；`h4`–`h6` 皆輸出為 `####`）、段落、粗體、斜體、超連結，以及清單（無序清單用 `-`，有序清單用 `1.`）。按鈕、`style`、`script` 與 `svg` 不會寫進檔案。
- **一鍵匯出**
  - 下載檔名為 `{搜尋關鍵字}_AI摘要.md`（檔名中不合法的字元會換成 `_`）。
  - 同時把完整 Markdown 複製到系統剪貼簿。
  - 畫面右下角會出現短暫的完成提示。
- **檔案開頭附來源資訊**：匯出內容會加上標題（搜尋關鍵字）、一行說明「擷取自 Google 搜尋 AI 摘要」，以及本機的建立時間。
- **按鈕樣式跟隨頁面**：按鈕使用透明背景與 `color: inherit`，用來配合 Google 搜尋的淺色或深色外觀。
- **完全在瀏覽器本機執行**：沒有背景 Service Worker，也沒有專案內的遠端伺服器或資料庫。

因為 Google 的 AI 摘要常常是搜尋後才動態出現，擴充功能會用 `MutationObserver` 持續監看頁面變化，再嘗試插入按鈕。

<!-- TODO: add screenshot of a downloaded Markdown file or a paste into a notes app -->

## 運作方式

此擴充功能使用 **Chrome Manifest V3**（版本 `1.0`），只有一個內容腳本，在指定的 Google 搜尋頁於 `document_idle` 時載入。

1. 在頁面中尋找精確文字「AI 摘要」或「AI Overview」，並向上找出外層卡片。
2. 把該卡片的 DOM 遞迴轉成 Markdown。
3. 用瀏覽器的 `Blob` 觸發 `.md` 下載，並在使用者點擊按鈕時呼叫 `navigator.clipboard.writeText`。

### 權限與用途

`manifest.json` **沒有**宣告 `storage`、`downloads`、`clipboardWrite` 或其他額外 `permissions`。它只透過內容腳本匹配以下搜尋頁：

- `*://www.google.com/search*`
- `*://www.google.com.tw/search*`
- `*://*.google.com/search*`
- `*://*.google.com.tw/search*`

也就是說，目前支援 `google.com` 與 `google.com.tw`（含子網域）的搜尋結果頁，並不涵蓋其他國家代碼網域（例如 `google.co.jp`）。剪貼簿寫入是在你點按鈕時，由頁面上的 Clipboard API 完成。

## 安裝方式

此專案目前沒有 Chrome 線上應用程式商店連結，請用開發人員模式載入未封裝目錄。

1. 下載或複製本專案：

   ```bash
   git clone https://github.com/grapefarm/google-ai-to-md.git
   ```

2. 在 Chrome 網址列開啟 `chrome://extensions/`。
3. 打開右上角的「開發人員模式」。
4. 點「載入未封裝項目」，選取本專案資料夾（裡面要看得到 `manifest.json`）。

## 使用方式

1. 前往 [Google 搜尋](https://www.google.com/search) 或 [Google 台灣](https://www.google.com.tw/search)，輸入問題並搜尋。
2. 若頁面上出現「AI 摘要」或「AI Overview」卡片，請到卡片下方的操作列。
3. 點「儲存為 MD」。
4. 瀏覽器會下載 `.md` 檔，內容也會複製到剪貼簿，可直接在筆記軟體裡貼上。

## 技術堆疊

- JavaScript 與 CSS（無 npm 套件、無打包步驟）
- Chrome Extension Manifest V3 內容腳本
- DOM 遞迴轉 Markdown、`MutationObserver`、`Blob` 下載、Clipboard API

## 專案結構

```text
google-ai-to-md/
├── manifest.json    # Manifest V3 設定與內容腳本匹配規則
├── content.js       # 偵測 AI 摘要、轉 Markdown、下載與複製
├── style.css        # 「儲存為 MD」按鈕與完成提示的樣式
├── .gitignore
└── README.md
```

此擴充功能沒有彈出視窗、背景腳本或圖示檔。

## 隱私說明

- 程式碼中沒有向第三方伺服器送出搜尋關鍵字或 AI 摘要內容。
- 沒有使用 `chrome.storage`，也沒有分析或帳號系統。
- 轉換、下載與複製都在你的瀏覽器本機完成。
- 內容腳本只注入 `google.com` 與 `google.com.tw` 的搜尋頁。

## 作者

[grapefarm](https://github.com/grapefarm)

---

# Google AI Overview to Markdown

A Chrome extension that turns a Google Search **AI Overview** into clean Markdown, downloads a `.md` file, and copies the same text to the clipboard. Useful if you keep notes in Obsidian, Notion, or a local editor.

<!-- TODO: add screenshot of a Google Search AI Overview with the “儲存為 MD” button in the action bar -->

## Features

- **Detects the card and injects a button**: When a result block titled “AI Overview” or “AI 摘要” appears, the extension adds a “儲存為 MD” (Save as MD) button next to the card’s action bar (for example Copy, Share, or Like). If that bar cannot be found, the button is added at the bottom of the card instead.
- **Keeps basic Markdown structure**: The converter handles headings (`h1`–`h3` become `#`–`###`; `h4`–`h6` all become `####`), paragraphs, bold, italic, links, and lists (unordered lists use `-`; ordered lists use `1.`). Buttons, `style`, `script`, and `svg` nodes are left out.
- **One-click export**
  - Downloads a file named `{search query}_AI摘要.md` (illegal filename characters are replaced with `_`).
  - Copies the full Markdown to the system clipboard at the same time.
  - Shows a short toast in the bottom-right corner when it finishes.
- **A short header in the file**: The export starts with the search query as the title, a line that says the text came from a Google Search AI Overview, and a local timestamp.
- **Button styling follows the page**: The button uses a transparent background and `color: inherit` so it can blend with Google Search in light or dark theme.
- **Runs only in the browser**: There is no background service worker, and this project does not use a remote server or database.

Because the AI Overview is often added to the page a moment after the search results, the extension uses a `MutationObserver` to watch for DOM changes and then tries to inject the button.

<!-- TODO: add screenshot of a downloaded Markdown file or a paste into a notes app -->

## How it works

This extension uses **Chrome Manifest V3** (version `1.0`). It is a single content script that loads at `document_idle` on selected Google Search pages.

1. It looks for the exact text “AI Overview” or “AI 摘要”, then walks up the DOM to find the card.
2. It walks that card’s DOM and converts it to Markdown.
3. It downloads the `.md` file with a `Blob`, and calls `navigator.clipboard.writeText` when you click the button.

### Permissions and why they are used

`manifest.json` does **not** declare `storage`, `downloads`, `clipboardWrite`, or any other extra `permissions`. It only registers a content script on these search URLs:

- `*://www.google.com/search*`
- `*://www.google.com.tw/search*`
- `*://*.google.com/search*`
- `*://*.google.com.tw/search*`

In other words, it currently runs on Search pages under `google.com` and `google.com.tw` (including subdomains). It does not cover other country domains such as `google.co.jp`. Clipboard writing is done with the page’s Clipboard API when you click the button.

## Installation

There is no Chrome Web Store listing in this repository. Load the unpacked folder in Developer mode.

1. Download or clone this project:

   ```bash
   git clone https://github.com/grapefarm/google-ai-to-md.git
   ```

2. In Chrome, open `chrome://extensions/`.
3. Turn on **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the project folder (it must contain `manifest.json`).

## Usage

1. Go to [Google Search](https://www.google.com/search) or [Google Taiwan](https://www.google.com.tw/search) and run a search.
2. If an “AI Overview” or “AI 摘要” card appears, look at the action bar at the bottom of the card.
3. Click **儲存為 MD**.
4. Chrome will download a `.md` file, and the same text will be copied to the clipboard so you can paste it into your notes.

## Tech stack

- JavaScript and CSS (no npm packages and no build step)
- Chrome Extension Manifest V3 content script
- DOM-to-Markdown conversion, `MutationObserver`, `Blob` download, and the Clipboard API

## Project structure

```text
google-ai-to-md/
├── manifest.json    # Manifest V3 settings and content-script matches
├── content.js       # Detect the AI Overview, convert, download, and copy
├── style.css        # Styles for the Save as MD button and the toast
├── .gitignore
└── README.md
```

This extension has no popup, background script, or icon files.

## Privacy

- The code does not send your search query or the AI Overview to a third-party server.
- It does not use `chrome.storage`, analytics, or an account system.
- Conversion, download, and clipboard copy all happen locally in your browser.
- The content script is injected only on Search pages under `google.com` and `google.com.tw`.

## Author

[grapefarm](https://github.com/grapefarm)
