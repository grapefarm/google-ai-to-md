# Google AI 摘要轉 Markdown (Chrome Extension) 🚀

一鍵將 Google 搜尋結果中的 **AI 摘要 (AI Overview)** 轉換為結構乾淨的 Markdown 格式，並自動下載為 `.md` 檔案且同步複製至剪貼簿。適合喜愛使用 **Obsidian**、**Notion** 或本機筆記軟體的使用者。

---

## ✨ 特色功能

- **自動偵測**：進入 Google 搜尋並出現 AI 摘要時，自動在操作按鈕列（複製、分享旁）注入「💾 儲存為 MD」按鈕。
- **排版保留**：自動保留標題階層（H1~H4）、列點清單（清單與編號）、粗體、斜體與超連結。
- **一鍵匯出**：
  - 自動觸發下載 `[搜尋關鍵字]_AI摘要.md`。
  - 同步複製完整 Markdown 內容到系統剪貼簿。
  - 附帶操作完成的 Toast 提示。
- **深淺色適配**：按鈕樣式無縫融入 Google 搜尋頁面的淺色與深色主題。
- **純前端運作**：零伺服器、無任何外部資料庫依賴，隱私安全，完全在用戶端本地執行。

---

## 🛠️ 安裝方式（開發者模式）

1. 將本專案 Clone 到本機：
   ```bash
   git clone https://github.com/grapefarm/google-ai-to-md.git
   ```
2. 打開 Chrome 瀏覽器，網址列輸入並前往：
   ```text
   chrome://extensions/
   ```
3. 開啟右上角的 **「開發人員模式 (Developer mode)」**。
4. 點選左上角 **「載入未封裝項目 (Load unpacked)」**。
5. 選取本專案資料夾即可完成安裝！

---

## 📖 使用教學

1. 前往 Google 搜尋任何問題（例如：「沖繩氣候」或「React 生命週期」）。
2. 當上方出現 Google「AI 摘要」卡片時，滑動至卡片最下方。
3. 點擊「💾 儲存為 MD」按鈕。
4. 瀏覽器將自動下載 `.md` 檔案，同時已複製至剪貼簿，可直接 `Ctrl + V` / `Cmd + V` 貼入你的筆記軟體！

---

## 📄 License

MIT License
