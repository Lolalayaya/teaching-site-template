---
name: lecture-from-material
description: 把老師現有的教材（Word、PDF、簡報、學習單文字，或口述的上課內容）轉成這個網站的講義 Markdown 檔。老師說「把這份講義放上網站」「做第○週的講義」時使用。
---

# 把教材轉成講義

專案規則見 [AGENTS.md](../../../AGENTS.md)。講義的欄位說明和可用的樣式，以 [templates/新增課程講義.md](../../../templates/新增課程講義.md) 為準；`src/content/lectures/week01-intro.md` 是完整範例。

## 步驟

1. **讀教材，問缺的欄位。** 從教材裡找出週次、主題、學習目標、要嵌入的 Google 表單／文件／Scratch／Canva 連結。教材裡沒有的，問老師：
   - 第幾週？給哪些年級或班級看？
   - 這週正在上的嗎？（是的話要設 `current: true`，並把其他講義的 `current` 拿掉，除非老師說不同班進度不同）
   - 要先公開，還是先藏起來（`published: false`）？

   完成條件：`title`、`unit`、`order`、`date` 都有值，對象（`grades`／`classes`）和 `current`、`published` 也已經決定。

2. **寫檔。** 新增 `src/content/lectures/week<兩位數週次>-<英文主題>.md`。
   - 標題：`第○週 主題`，週次用國字。
   - `order`：比現有講義最大的 `order` 再大一點。
   - 內文用 `##` 分段。學生要照抄的句子用 `example-quote`，跟重點放在一起的補充說明用 `explain`，要學生去繳交的地方用 `submit-box`。
   - 嵌入連結轉成可以嵌入的網址（Google 文件用 `/preview`、Scratch 加 `/embed`、Google 表單要用 `?embedded=true` 的網址），放進 `embeds`。
   - 教材裡有學生個資、個別成績或考試答案：拿掉，並告訴老師拿掉了什麼。

   完成條件：教材的每一段都有出現在講義裡，或已經跟老師說明為什麼沒放。

3. **驗收。** 跑 `npm run build`。

   完成條件：建置成功，`dist/lectures/<檔名>/index.html` 存在，週次標籤有出現（HTML 裡有 `week-badge`）。

4. **交代老師。** 說明講義的網址，以及推上 GitHub 之後要等 1～3 分鐘才會更新；推送前先問老師同不同意。之後要小修改，老師可以直接用後台（/admin 的「講義」分頁）的「編輯」。
