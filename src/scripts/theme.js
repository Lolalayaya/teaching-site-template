import { THEME } from '../../site.config.mjs';
import { getTheme } from '../styles/themes.mjs';
import { faviconSvg } from './favicon.js';

const STORAGE_KEY = 'teaching-site:theme';

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

function getEffectiveTheme() {
  const saved = getSavedTheme();
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

const PALETTE = getTheme(THEME);
const FAVICON_COLOR = { light: PALETTE.light.accent, dark: PALETTE.dark.accent };

// The static favicon.svg file only follows the OS prefers-color-scheme —
// it can't see this page's manual light/dark override. When the user has
// picked an explicit theme, swap the <link> to a matching data: URI instead;
// with no explicit choice, leave the original file so it keeps auto-following
// the system setting.
let defaultFaviconHref = null;

function applyFavicon(theme, hasSavedTheme) {
  const link = document.querySelector('link[rel="icon"]');
  if (!link) return;
  if (defaultFaviconHref === null) {
    defaultFaviconHref = link.getAttribute('href');
  }
  if (hasSavedTheme) {
    link.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(faviconSvg(FAVICON_COLOR[theme])));
  } else {
    link.setAttribute('href', defaultFaviconHref);
  }
}

export function initThemeToggle() {
  const button = document.querySelector('[data-theme-toggle]');
  applyFavicon(getEffectiveTheme(), getSavedTheme() !== null);
  if (!button) return;

  function updateLabel(theme) {
    button.textContent = theme === 'dark' ? '切換為淺色' : '切換為深色';
  }

  updateLabel(getEffectiveTheme());

  button.addEventListener('click', () => {
    const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* localStorage unavailable — theme still applies for this page view */
    }
    applyFavicon(next, true);
    updateLabel(next);
  });
}
