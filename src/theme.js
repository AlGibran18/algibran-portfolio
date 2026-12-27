import { useSyncExternalStore } from 'react';

// index.html sets the first theme before anything is drawn: the saved choice, or else the device setting.
const storageKey = 'portfolio-theme';
const pageColors = { light: '#f8f8f4', dark: '#141a15' };
const listeners = new Set();
const root = document.documentElement;
const deviceTheme = window.matchMedia('(prefers-color-scheme: dark)');

const savedTheme = () => {
  try { return window.localStorage.getItem(storageKey); } catch { return null; }
};
const currentTheme = () => (root.dataset.theme === 'dark' ? 'dark' : 'light');

function applyTheme(theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageColors[theme]);
  listeners.forEach(listener => listener());
}

export function toggleTheme() {
  const theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try { window.localStorage.setItem(storageKey, theme); } catch { /* The choice then lasts until the page closes. */ }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !document.startViewTransition) {
    applyTheme(theme);
    return;
  }
  root.classList.add('is-changing-theme');
  document.startViewTransition(() => applyTheme(theme)).finished.finally(() => root.classList.remove('is-changing-theme'));
}

// Follow the device until the visitor makes a choice, and keep other open tabs the same.
deviceTheme.addEventListener?.('change', event => {
  if (!savedTheme()) applyTheme(event.matches ? 'dark' : 'light');
});
window.addEventListener('storage', event => {
  if (event.key === storageKey && pageColors[event.newValue]) applyTheme(event.newValue);
});

const subscribe = listener => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useTheme = () => useSyncExternalStore(subscribe, currentTheme);
