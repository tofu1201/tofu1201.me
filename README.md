# [Tofu](https://tofu1201.me)

陳宥輔（Yufu Chen／Tofu Chen）的個人網站，收錄新竹縣兒少代表參與紀錄、兒少提案、程式作品與專題文章。

## 開發

使用 React、TypeScript、Vite 和 Tailwind CSS。建議搭配 Node.js 22.18 以上執行測試。

```sh
npm ci
npm run dev
```

個人資料、歷程、提案、文章與備用作品放在 [portfolioData.ts](src/data/portfolioData.ts)。作品頁會從 GitHub 讀取最近更新的公開專案。插畫使用 SVG，動畫定義在 [motion.css](src/motion.css)。

## 網址與搜尋索引

Vite 會依照 [頁面路徑](src/pages.ts) 和 [搜尋摘要](src/render.tsx) 產生各頁 HTML、結構化資料、`robots.txt` 與 `sitemap.xml`。舊的書籤連結會轉到對應頁面。文章頁有第一篇文章後，重新建置就會加入網站地圖。

兒少代表例會透過 `meeting` 填入紀錄 ID、西元日期和該年度的例會次數。民國年份由日期計算，其他委員會的屆次與場次分開記錄。

## 測試

```sh
npx playwright install chromium --only-shell
npm test
```

測試會建置網站，使用 Playwright 和 axe-core 檢查七頁的窄螢幕與桌面版、鍵盤操作、減少動態效果及留言傳送。另會關閉 JavaScript 檢查搜尋引擎可見的姓名、會議日期及頁面網址。測試期間以模擬回應取代通知服務。無障礙標章仍需人工檢測與正式審核。

## 部署

Cloudflare Pages 的建置指令是 `npm run build`，輸出目錄是 `dist`。留言功能使用 [Pages Function](functions/api/contact.ts)。請在 Cloudflare 設定 `DISCORD_WEBHOOK_URL`，或同時設定 `TELEGRAM_BOT_TOKEN` 和 `TELEGRAM_CHAT_ID`。本機 Vite 預覽不會轉送留言。

## 授權

© 2026 Tofu. All rights reserved. [Chiron GoRound TC 字型子集](public/fonts/chiron-OFL.txt)與 [Fredoka](public/fonts/fredoka-OFL.txt) 採用 SIL Open Font License 1.1。
