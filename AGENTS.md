# 給 AI 程式助手的專案說明

這是一個給國中小老師用的課程網站模板（Astro 靜態網站，用 GitHub Actions 部署到 GitHub Pages）。使用者通常**不是工程師**：用他們的語言回答、少用術語，每次改完都要告訴他們接下來在 GitHub 上要按什麼、要等多久。

## 先找對的流程

- **初次設定網站**（網站名稱、GitHub 帳號、任教班級、配色、老師密碼）→ 照 [.agents/skills/site-setup/SKILL.md](.agents/skills/site-setup/SKILL.md)
- **把老師的教材變成講義**（Word、PDF、簡報文字、口述內容）→ 照 [.agents/skills/lecture-from-material/SKILL.md](.agents/skills/lecture-from-material/SKILL.md)
- **改外觀、新增頁面或元件**：先讀 [design.md](design.md)

## 檔案地圖

| 要改的東西 | 在哪裡 |
| --- | --- |
| 網站名稱、GitHub 帳號與 repo、任教班級、配色、要不要班級密碼 | `site.config.mjs`（每個欄位都有註解） |
| 配色的實際顏色、自訂新配色 | `src/styles/themes.mjs` |
| 老師密碼、班級密碼規則、每週密語 | `src/scripts/classPasswords.js` |
| 講義 | `src/content/lectures/*.md`，欄位定義在 `src/content.config.ts` |
| 學生作品 | `src/content/showcase/*.md` |
| 課堂規則、評分標準 | `src/pages/rules.md`、`src/pages/grades.md` |
| 密室逃脫題目 | `src/content/escape-room.config.json` |
| 老師後台（/admin） | `src/pages/admin/index.astro`、`src/scripts/admin/` |

## 一定要知道的規則

- **驗收就是 `npm run build` 成功。** 部署時 GitHub Actions 跑的就是它；失敗的話老師只會看到一個紅色叉叉，看不懂原因。
- **改 `GITHUB.branch` 時，`.github/workflows/deploy.yml` 的 `branches:` 也要一起改**，那個檔案讀不到 `site.config.mjs`。
- **講義標題的週次用國字**：「第十三週 ○○」。`src/scripts/weekLabel.js` 只認國字，寫成「第13週」就不會變成週次標籤。
- **老師後台會透過 GitHub API 讀寫講義和作品的 frontmatter**（`src/scripts/admin/frontmatter.js`）。新增或改名欄位時，要同時改 `src/content.config.ts` 和後台的表單。
- **localStorage 的 key（`teaching-site:*`）不要改名**，改了已經登入的學生和老師會全部被登出、後台通行碼也會消失。
- **網站和 repo 都是公開的**，密碼只是擋住一般學生。不要放學生個資、個別成績或考試答案；需要收資料就用 Google 表單嵌入。
- **不讓搜尋引擎收錄的頁面**要加 `noindex`（`BaseLayout` 的 `noindex` prop），網址開頭也要加進 `astro.config.mjs` 的 `NOINDEX_PATHS`，sitemap 才會一起排除。
- 這個 repo 本身（Lolalayaya/teaching-site-template）不部署，`deploy.yml` 用 `if: github.repository != ...` 跳過；老師用模板複製出去的 repo 會正常部署。

## 本機開發

需要 Node.js 22 以上。`npm install` 之後：

- 開發伺服器用背景模式：`astro dev --background`，用 `astro dev stop`、`astro dev status`、`astro dev logs` 管理。網址是 http://localhost:4321/<repo 名稱>/
- 建置：`npm run build`

Astro 文件：https://docs.astro.build
