# 教師課程網站模板

給國中小老師用的課程網站模板，不限科目，用 [Astro](https://astro.build) 製作，免費架在 GitHub Pages 上。

網站提供這些功能：
- **課程講義**：每週一篇，可以嵌入 Google 文件、表單、Scratch、Canva。
- **首頁置頂**：顯示「本堂課・今日重點」。
- **學生進站選班級**：用班級密碼進站，網站只顯示該班相關的內容。
- **學生作品展示**、**課堂規則**和**評分標準**頁面。
- **老師後台**（`/admin`）：直接在網頁上新增、修改講義，不用碰程式碼。
- **互動任務範例**：一個「密室逃脫」闖關遊戲，題目可以在後台修改。

## 畫面預覽

| 學生進站：選班級、輸入班級密碼 | 首頁：本堂課・今日重點 |
| --- | --- |
| ![進站選班級](docs/screenshots/gate.png) | ![首頁](docs/screenshots/home.png) |
| **講義頁：週次標籤與講義樣式** | **老師後台：在網頁上新增講義** |
| ![講義頁](docs/screenshots/lecture.png) | ![老師後台](docs/screenshots/admin.png) |
| **互動任務範例：密室逃脫** | |
| ![密室逃脫](docs/screenshots/escape-room.png) | |

## 一、建立你自己的網站（約 15 分鐘）

整個過程都在 GitHub 網頁上完成，不用安裝任何軟體。

1. **註冊 GitHub 帳號**：沒有的話先到 [github.com](https://github.com) 註冊。
2. **複製模板**：在這個 repo 的頁面右上角按綠色的 **Use this template** → **Create a new repository**。
   - Repository name 取一個英文名稱，例如 `teaching-site`。這個名稱會出現在網址裡。
   - 選 **Public**。GitHub Pages 的免費方案只能架設公開的 repo。
3. **修改網站設定**：在你的新 repo 裡打開 `site.config.mjs`，按右上角的鉛筆圖示編輯：
   - `SITE.name`：網站名稱，例如「王老師的數學課」。
   - `SITE.description`、`SITE.tagline`、`SITE.footer`：介紹文字。
   - `GITHUB.owner`：你的 GitHub 帳號。
   - `GITHUB.repo`：第 2 步取的 repo 名稱，大小寫要完全一樣。
   - `TAUGHT_CLASSES`：這學期任教的年級和班級。例如任教 7 年級 1～5 班，就寫 `7: ['01', '02', '03', '04', '05']`。

   改完按右上角 **Commit changes** 存檔。
4. **修改密碼**：打開 `src/scripts/classPasswords.js`，把 `TEACHER_PASSWORD` 改成你自己的老師密碼，存檔。
5. **開啟 GitHub Pages**：到 repo 的 **Settings → Pages**，把 **Source** 改成 **GitHub Actions**。
6. **觸發部署**：到 **Actions** 分頁。如果剛才的部署失敗了（因為那時 Pages 還沒開），點進最新一筆，按 **Re-run all jobs**。
7. **打開網站**：部署完成、出現綠色勾勾後，網址是 `https://你的帳號.github.io/repo名稱/`。

> 之後每次存檔（commit），網站都會自動重新部署，約 1～3 分鐘後更新。

## 二、日常使用：老師後台

到 `https://你的帳號.github.io/repo名稱/admin/`，輸入老師密碼。

**第一次使用要先設定 GitHub Token**，讓後台可以幫你存檔：
1. 依照後台頁面上的連結，到 GitHub 建立一組 **Fine-grained personal access token**。
2. Repository access 選 **Only select repositories**，再選你的網站 repo。
3. Permissions 只開 **Contents: Read and write** 這一項。
4. 把產生的 token 貼回後台，按儲存。

token 只會存在這台電腦的瀏覽器裡。換電腦時要重新貼一次，也不要把 token 給別人。

後台有三個分頁：

| 分頁 | 可以做什麼 |
| --- | --- |
| 講義 | 新增、修改講義，設定置頂、公開與否、適用班級 |
| 作品集 | 新增學生作品 |
| 密室逃脫 | 修改題目和答案，或一鍵重置所有學生的闖關進度 |

## 三、講義的幾個重要設定

講義放在 `src/content/lectures/`，一篇一個檔案。用後台新增最簡單；想直接改檔案的話，可以照 `templates/新增課程講義.md` 填空。

| 設定 | 作用 |
| --- | --- |
| `title` | 標題。用「第○週」開頭會自動變成週次標籤，例如「第三週 認識 Scratch」 |
| `current: true` | 出現在首頁「本堂課・今日重點」。換週時記得把上週的拿掉 |
| `published: false` | 還沒公開：學生看不到，搜尋引擎也不會收錄，老師模式看得到 |
| `grades: ['7']` | 只給 7 年級看。不寫 = 全部年級 |
| `classes: ['701', '703']` | 只給這幾班看。不寫 = 該年級全部班級 |
| `embeds` | 嵌入 Google 文件、表單、Scratch、Canva |

模板內附三篇**示範講義**（`week01-intro`、`week01-recap`、`week02-draft`），示範上面這些設定和講義樣式。看懂之後可以直接改寫或刪掉。

### 各平台的「嵌入用網址」

- **Scratch**：專案網址 `scratch.mit.edu/projects/數字ID` 後面加上 `/embed`。
- **Google 文件／試算表**：分享連結的 `/edit` 換成 `/preview`。
- **Google 表單**：「傳送 → `<>`」，複製 `<iframe src="...">` 裡的網址（要包含 `?embedded=true`）。
- **Canva**：「分享 → 更多 → 嵌入」，複製 `<iframe>` 裡的網址。

## 四、班級密碼與老師模式

學生第一次進站要輸入**班級密碼**，網站就知道他是哪一班，只顯示該班的內容。登入 1 小時後會自動登出。

班級密碼是自動組出來的，規則在 `src/scripts/classPasswords.js`：
- 公式是「年級字根＋班號字根＋每週密語」。
- 例如 7 年 5 班，每週密語是 `w1`，密碼就是 `septquintw1`。
- 每週只要改 `WEEKLY_CODE`，舊密碼就會失效。
- 想換成別的規則，也可以直接改這個檔案。

輸入**老師密碼**會進入老師模式，看得到所有班級和未公開的講義。

> ⚠️ 這些密碼都寫在網頁程式碼裡，懂技術的人看原始碼就找得到。它只能擋住大部分學生，**不能用來保護個資、成績或考試答案**。網站上的所有內容都應視為公開。

## 五、其他頁面

| 頁面 | 檔案 |
| --- | --- |
| 課堂規則 | `src/pages/rules.md` |
| 評分標準 | `src/pages/grades.md` |
| 學生作品 | `src/content/showcase/`（用後台新增，或照 `templates/新增學生作品.md` 填空） |

`rules.md` 和 `grades.md` 目前是示範內容，請改成你自己的規則。**評分標準頁只放規則，不要放學生的個別成績。**

## 六、搜尋引擎

- 講義、規則、評分頁會列進 `sitemap-index.xml`，讓 Google 收錄。
- 學生作品、後台、互動任務、未公開講義都加了 `noindex`，不會被收錄。

如果你自己新增了一個不想被收錄的頁面：
1. 在頁面上加 `noindex`。
2. 把網址開頭加進 `astro.config.mjs` 的 `NOINDEX_PATHS`。

## 七、用 AI 幫忙改網站

想新增功能（例如做一個新的互動任務），可以用 [Claude Code](https://claude.com/claude-code) 之類的 AI 程式助手：
- 打開這個資料夾，直接用中文描述你要什麼。
- repo 裡的 `CLAUDE.md` 和 `design.md`（設計規範）會讓 AI 照著現有的架構和風格修改。

想在自己電腦上預覽，需要先安裝 [Node.js](https://nodejs.org) 22 以上：

```sh
npm install
npm run dev       # 本機預覽, http://localhost:4321
npm run build     # 產生正式版到 ./dist
```

## 八、這個網站做不到的事

這是純靜態網站，GitHub Pages 沒有後端伺服器，所以：
- **不能真正登入**，也不能讓學生只看到自己的成績。
- **不能存學生資料**。需要收作業、測驗、自動計分，請用 Google 表單，再用 `embeds` 的 `google-form` 嵌入講義。
