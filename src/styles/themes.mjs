// 網站配色。要換配色，改 site.config.mjs 的 THEME 就好，不用改這個檔案。
//
// 每組配色都有淺色（light）和深色（dark）兩套，網站右上角的按鈕可以切換。
// 想自己做一組新配色：複製其中一組、改名字和顏色，再把 THEME 設成新名字。
// 改顏色時請確認文字看得清楚：accent 是連結和標題用的強調色，
// 它在 paper（背景）上的對比要夠（可以用 https://webaim.org/resources/contrastchecker/ 檢查，
// 數字至少 4.5）。
//
// 各欄位的用途：
//   paper       頁面背景
//   paper2      卡片、表格標題等比背景再深（或亮）一點的底色
//   ink         內文文字
//   border      分隔線、卡片邊框
//   accent      連結、強調文字
//   accentHover 滑鼠移到連結上的顏色
//   accentTint  淡淡的強調色底（例如目前週次的標籤）
//   fill        按鈕底色（淺色模式通常跟 accent 一樣）
//   fillHover   滑鼠移到按鈕上的底色
//   onFill      按鈕上的文字顏色

export const THEMES = {
  slate: {
    label: '黑板（石板黑）',
    light: {
      paper: '#F2F1ED',
      paper2: '#E6E5DF',
      ink: '#22252A',
      border: '#D0CFC8',
      accent: '#3B4A58',
      accentHover: '#2A3642',
      accentTint: '#E0E4E8',
      fill: '#3B4A58',
      fillHover: '#2A3642',
      onFill: '#F2F1ED',
    },
    dark: {
      paper: '#2E3234',
      paper2: '#373C3E',
      ink: '#EFEEE8',
      border: '#50575A',
      accent: '#F2D56B',
      accentHover: '#F8E7A6',
      accentTint: '#4A4632',
      fill: '#F2D56B',
      fillHover: '#F8E7A6',
      onFill: '#262A2C',
    },
  },
  board: {
    label: '黑板（教室綠）',
    light: {
      paper: '#F3F2EC',
      paper2: '#E6E8E0',
      ink: '#1F2A24',
      border: '#CFD4C9',
      accent: '#2F5A43',
      accentHover: '#22442F',
      accentTint: '#DDE8DF',
      fill: '#2F5A43',
      fillHover: '#22442F',
      onFill: '#F3F2EC',
    },
    dark: {
      paper: '#2F4A3C',
      paper2: '#375646',
      ink: '#F2F1E9',
      border: '#4F6E5E',
      accent: '#F4D35E',
      accentHover: '#F9E59C',
      accentTint: '#4A5B3B',
      fill: '#F4D35E',
      fillHover: '#F9E59C',
      onFill: '#24392E',
    },
  },
  pencil: {
    label: '鉛筆＋螢光筆',
    light: {
      paper: '#FBFAF4',
      paper2: '#F1EFE5',
      ink: '#2A2B2E',
      border: '#DCD9CC',
      accent: '#7A5200',
      accentHover: '#5F3F00',
      accentTint: '#FFF1A8',
      fill: '#2A2B2E',
      fillHover: '#45474C',
      onFill: '#FBFAF4',
    },
    dark: {
      paper: '#232427',
      paper2: '#2C2E32',
      ink: '#ECEBE6',
      border: '#45484E',
      accent: '#F0C04A',
      accentHover: '#F7DA8E',
      accentTint: '#3E3720',
      fill: '#F0C04A',
      fillHover: '#F7DA8E',
      onFill: '#232427',
    },
  },
  map: {
    label: '舊地圖',
    light: {
      paper: '#F1EAD8',
      paper2: '#E7DDC6',
      ink: '#2A2620',
      border: '#D2C6AA',
      accent: '#2C5E73',
      accentHover: '#1F4757',
      accentTint: '#DCE6E3',
      fill: '#2C5E73',
      fillHover: '#1F4757',
      onFill: '#F1EAD8',
    },
    dark: {
      paper: '#1E2426',
      paper2: '#283033',
      ink: '#EDE6D4',
      border: '#3E4A4D',
      accent: '#E2B86B',
      accentHover: '#F0D6A4',
      accentTint: '#3F3524',
      fill: '#2F6A80',
      fillHover: '#3A7C93',
      onFill: '#EDE6D4',
    },
  },
};

export function getTheme(name) {
  return THEMES[name] ?? THEMES.slate;
}

function vars(c) {
  return [
    `--color-paper:${c.paper}`,
    `--color-paper-2:${c.paper2}`,
    `--color-ink:${c.ink}`,
    `--color-border:${c.border}`,
    `--color-accent:${c.accent}`,
    `--color-accent-hover:${c.accentHover}`,
    `--color-accent-tint:${c.accentTint}`,
    `--color-accent-fill:${c.fill}`,
    `--color-accent-fill-hover:${c.fillHover}`,
    `--color-on-accent-fill:${c.onFill}`,
  ].join(';');
}

// 產生放進 <head> 的 CSS。淺色是預設；系統深色時自動切深色，
// 但使用者按過切換按鈕（html 上有 data-theme）就以按鈕為準。
export function themeCss(name) {
  const t = getTheme(name);
  return (
    `:root{${vars(t.light)}}` +
    `@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${vars(t.dark)}}}` +
    `:root[data-theme="dark"]{${vars(t.dark)}}`
  );
}
