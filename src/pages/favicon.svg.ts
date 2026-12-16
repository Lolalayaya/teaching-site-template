// 分頁小圖示（favicon），顏色跟著 site.config.mjs 選的配色。
import type { APIRoute } from 'astro';
import { THEME } from '../../site.config.mjs';
import { getTheme } from '../styles/themes.mjs';
import { faviconSvg } from '../scripts/favicon.js';

export const GET: APIRoute = () => {
  const t = getTheme(THEME);
  return new Response(faviconSvg(t.light.accent, t.dark.accent), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
};
