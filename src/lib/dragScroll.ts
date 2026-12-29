/** على اللابتوب: سحب الشرائط الأفقية بالماوس كما تُسحب باللمس */
export function enableDragScroll() {
  let el: HTMLElement | null = null;
  let x = 0,
    start = 0,
    moved = false;
  addEventListener('pointerdown', (e) => {
    moved = false;
    if (e.pointerType !== 'mouse') return;
    el = (e.target as HTMLElement).closest('.overflow-x-auto');
    if (el) {
      x = e.clientX;
      start = el.scrollLeft;
    }
  });
  addEventListener('pointermove', (e) => {
    if (!el) return;
    if (Math.abs(e.clientX - x) > 6) moved = true;
    if (moved) el.scrollLeft = start - (e.clientX - x);
  });
  addEventListener('pointerup', () => {
    el = null;
  });
  addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.stopPropagation();
        e.preventDefault();
        moved = false;
      }
    },
    true,
  );
}
