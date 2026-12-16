// 網站設定：換老師、換 repo、換學期時，只需要改這個檔案。
//
// 這裡的值會被網站頁面、老師後台（/admin）和 astro.config.mjs 一起讀取。
// 唯一不能從這裡讀的是 .github/workflows/deploy.yml 的分支名稱，
// 改 GITHUB.branch 時要記得也去改那個檔案的 `branches: [...]`。
//
// 老師密碼、班級密碼規則不放這裡，在 src/scripts/classPasswords.js。

// 網站名稱與說明文字
export const SITE = {
  // 出現在導覽列、首頁大標題、分頁標題（例如「課程講義 | ○○老師的○○課」）、頁尾
  name: '○○老師的○○課',
  // 搜尋引擎與分享連結會顯示的一句話介紹
  description: '○○課程教材網站',
  // 首頁大標題下面那一句
  tagline: '這裡收錄課程的講義與同學們的作品，歡迎隨時進來逛逛、複習功課！',
  // 每頁最下面，接在網站名稱後面
  footer: '僅供本班學生課程學習使用',
};

// 網站配色，可以選：
//   'ocean'  海洋藍     'forest' 森林綠     'sakura' 櫻花粉
//   'sunny'  暖陽橘     'kraft'  牛皮紙＋桑葚紫
// 每組都有淺色和深色兩套，學生可以用網站右上角的按鈕切換。
// 想自訂顏色，見 src/styles/themes.mjs 最上面的說明。
export const THEME = 'ocean';

// GitHub 帳號與 repo：決定網站網址，也決定老師後台要把內容存到哪裡。
// 網站網址會是 https://<owner>.github.io/<repo>/
export const GITHUB = {
  owner: 'your-github-account',
  repo: 'teaching-site',
  branch: 'main',
};

// 學生進站要不要輸入班級密碼。
// false（預設）：學生只要選年級和班級就能進站，網站一樣會依班級顯示內容。
// true：學生還要輸入班級密碼，密碼規則與每週密語在 src/scripts/classPasswords.js。
// 不管開不開，老師都是用老師密碼（也在 classPasswords.js）進入老師模式和後台。
export const CLASS_PASSWORD = false;

// 這學期實際任教的班級：key 是年級，value 是班號（兩位數字串）。
// 會用在進站選班級、班級密碼、後台的班級勾選。
export const TAUGHT_CLASSES = {
  7: ['01', '02', '03'],
  8: ['01', '02'],
};
