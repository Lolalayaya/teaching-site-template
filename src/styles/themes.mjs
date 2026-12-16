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
  ocean: {
    label: '海洋藍',
    light: {
      paper: '#F3F6FA',
      paper2: '#E8EEF5',
      ink: '#15202B',
      border: '#CBD5E1',
      accent: '#1D4E89',
      accentHover: '#133A68',
      accentTint: '#DCE8F6',
      fill: '#1D4E89',
      fillHover: '#133A68',
      onFill: '#F3F6FA',
    },
    dark: {
      paper: '#111927',
      paper2: '#1C2534',
      ink: '#edeef0',
      border: '#363F4E',
      accent: '#70b8ff',
      accentHover: '#c2e6ff',
      accentTint: '#003362',
      fill: '#205d9e',
      fillHover: '#2870bd',
      onFill: '#edeef0',
    },
  },

  forest: {
    label: '森林綠',
    light: {
      paper: '#F2F0E6',
      paper2: '#E8E5D8',
      ink: '#1C2119',
      border: '#D3CFBE',
      accent: '#2F5D3A',
      accentHover: '#22452A',
      accentTint: '#DDE8D8',
      fill: '#2F5D3A',
      fillHover: '#22452A',
      onFill: '#F2F0E6',
    },
    dark: {
      paper: '#141a15',
      paper2: '#202221',
      ink: '#eceeed',
      border: '#444947',
      accent: '#71d083',
      accentHover: '#c2f0c2',
      accentTint: '#1d3a24',
      fill: '#366740',
      fillHover: '#3e7949',
      onFill: '#eceeed',
    },
  },

  sakura: {
    label: '櫻花粉',
    light: {
      paper: '#FBF2F2',
      paper2: '#F5E6E7',
      ink: '#25181C',
      border: '#E8D0D3',
      accent: '#9E2B50',
      accentHover: '#7A1F3D',
      accentTint: '#F6DCE3',
      fill: '#9E2B50',
      fillHover: '#7A1F3D',
      onFill: '#FBF2F2',
    },
    dark: {
      paper: '#1a191b',
      paper2: '#2b292d',
      ink: '#eeeef0',
      border: '#49474e',
      accent: '#ff92ad',
      accentHover: '#fdd3e8',
      accentTint: '#4d122f',
      fill: '#873356',
      fillHover: '#b0436e',
      onFill: '#eeeef0',
    },
  },

  sunny: {
    label: '暖陽橘',
    light: {
      paper: '#FFF8EC',
      paper2: '#FBEEDA',
      ink: '#2A1F14',
      border: '#EBD9BC',
      accent: '#9A3412',
      accentHover: '#7C2D12',
      accentTint: '#FDE3CF',
      fill: '#9A3412',
      fillHover: '#7C2D12',
      onFill: '#FFF8EC',
    },
    dark: {
      paper: '#1e160f',
      paper2: '#2a2a28',
      ink: '#eeeeec',
      border: '#494844',
      accent: '#ff801f',
      accentHover: '#ffe0c2',
      accentTint: '#462100',
      fill: '#7e451d',
      fillHover: '#a35829',
      onFill: '#eeeeec',
    },
  },

  kraft: {
    label: '牛皮紙＋桑葚紫',
    light: {
      paper: 'oklch(87% 0.05 75)',
      paper2: 'oklch(85% 0.048 75)',
      ink: 'oklch(20% 0.012 335)',
      border: 'oklch(78% 0.05 75)',
      accent: 'oklch(33% 0.11 335)',
      accentHover: 'oklch(26% 0.11 335)',
      accentTint: 'oklch(91% 0.04 335)',
      fill: 'oklch(33% 0.11 335)',
      fillHover: 'oklch(26% 0.11 335)',
      onFill: 'oklch(87% 0.05 75)',
    },
    dark: {
      paper: '#1e1a16',
      paper2: '#2a2a28',
      ink: '#eeeeec',
      border: '#494844',
      accent: '#e796f3',
      accentHover: '#f4d4f4',
      accentTint: '#451d47',
      fill: '#734079',
      fillHover: '#92549c',
      onFill: '#eeeeec',
    },
  },
};

export function getTheme(name) {
  return THEMES[name] ?? THEMES.ocean;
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
