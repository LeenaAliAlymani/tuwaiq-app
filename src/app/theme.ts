import { useEffect } from 'react';
import { getState, update, useStore } from '../lib/store';

const media = matchMedia('(prefers-color-scheme: dark)');
export const isDark = () => {
  const t = getState().theme;
  return t === 'dark' || (t === 'system' && media.matches);
};

export function applyTheme() {
  document.documentElement.classList.toggle('dark', isDark());
  paintStatusBar();
}
export function toggleTheme() {
  update({ theme: isDark() ? 'light' : 'dark' });
  applyTheme();
}
/** يلوّن شريط حالة الآيفون بلون أعلى الشاشة الحالية */
export function paintStatusBar() {
  requestAnimationFrame(() => {
    const all = document.querySelectorAll<HTMLElement>('[data-screen]');
    const el = all[all.length - 1];
    if (!el) return;
    const color = el.dataset.bar
      ? getComputedStyle(document.documentElement).getPropertyValue(el.dataset.bar) || el.dataset.bar
      : getComputedStyle(el).backgroundColor;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', color.trim() || '#ffffff');
  });
}
export function useTheme() {
  const theme = useStore((s) => s.theme);
  useEffect(() => {
    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [theme]);
}
