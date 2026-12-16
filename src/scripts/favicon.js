// 分頁小圖示的 SVG。給一個顏色就是單色；給兩個就是「淺色系統用第一個、深色系統用第二個」。
const SHAPES =
  '<rect x="18" y="22" width="74" height="62" rx="13"/><line x1="18" y1="42" x2="92" y2="42"/><line x1="30" y1="32" x2="58" y2="32"/><path d="M58 68 77.1 113.9 83.9 93.9 103.9 87.1Z"/>';

export function faviconSvg(color, darkColor) {
  const style = darkColor
    ? `<style>g{stroke:${color}}@media (prefers-color-scheme: dark){g{stroke:${darkColor}}}</style>`
    : `<style>g{stroke:${color}}</style>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none"><g stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${SHAPES}</g>${style}</svg>`;
}
