import { useEffect } from 'react';
import { getState, update, useStore, useVar } from '../lib/store';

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

const dependentColors = ['blue', 'pink', 'mint', 'cream', 'lavender'];
/** لون بطاقات فهد: يتبع اللون المختار في إضافة تابع، ويظهر في صفحته وحسابي */
export function useDependentTheme() {
  const choice = useVar('dependent/theme');
  useEffect(() => {
    const name = dependentColors[Number(choice) - 1] ?? 'blue';
    const root = document.documentElement.style;
    root.setProperty('--p-dependent-theme-color', `var(--dependent-${name})`);
    root.setProperty('--p-dependent-theme-motif', `var(--dependent-${name}-motif)`);
  }, [choice]);
}
