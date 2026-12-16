---
name: site-setup
description: 第一次設定這個課程網站：網站名稱、GitHub 帳號與 repo、任教班級、配色、老師密碼、要不要班級密碼。老師說「幫我設定網站」「換學期」「換配色」時使用。
---

# 設定課程網站

專案規則見 [AGENTS.md](../../../AGENTS.md)。每個設定值的意思寫在 `site.config.mjs` 的註解裡，以註解為準。

## 步驟

1. **問齊資料。** 一次問完下面這些問題，老師已經講過的就不要再問：
   - 網站名稱（例如「王老師的數學課」）、一句話介紹
   - GitHub Username、repo 名稱（看 `git remote -v`；查不到才問）
   - 這學期教哪些年級、哪些班
   - 配色：列出 `site.config.mjs` 註解裡的選項讓老師挑；沒意見就用目前的值
   - 老師密碼（提醒老師：repo 是公開的，不要用其他帳號在用的密碼）
   - 要不要班級密碼（預設不要；說明打開後學生每週要輸入密碼）

   完成條件：每一項都有答案，或老師明確說「用預設」。

2. **改檔案。**
   - `site.config.mjs`：`SITE`、`GITHUB`、`THEME`、`CLASS_PASSWORD`、`TAUGHT_CLASSES`。班號一律是兩位數字串（`'05'`）。
   - `src/scripts/classPasswords.js`：`TEACHER_PASSWORD`。
   - 老師想要的顏色不在選項裡：在 `src/styles/themes.mjs` 複製一組來改，`accent` 對 `paper`、深色模式的 `accent` 對深色 `paper`，對比都要 ≥ 4.5，算出數字給老師看。

3. **驗收。** 跑 `npm run build`。

   完成條件：建置成功，而且 `dist/index.html` 裡出現新的網站名稱。

4. **交代老師在 GitHub 上要做的事。** 依情況說明，用 README 的步驟編號，讓老師能對照截圖：
   - 還沒把修改推上 GitHub：說明要 commit 和 push（先問老師同不同意，再執行）。
   - 新網站：Settings → Pages → Source 選 **GitHub Actions**（README 第一部分步驟 3）。
   - 推上去之後到 **Actions** 等綠色勾勾（步驟 6），網址是 `https://<owner>.github.io/<repo>/`。
   - 老師密碼改了：後台通行碼不受影響；班級密碼打開了：告訴老師這週每個班的密碼（規則見 `classPasswords.js`）。
