/** شارة الاستضافة تطفو أسفل الشاشة: نحجز لها مساحة حتى لا تغطي أزرار التطبيق، وترجع المساحة إذا أُخفيت */
const ours = (el: Element) => el.id === 'root' || /^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE|HEAD|BODY)$/.test(el.tagName);

export function reserveHostBadge() {
  const root = document.documentElement;
  const watched = new WeakSet<Element>();
  const check = () => {
    const extras = [...document.body.children, ...root.children].filter((el) => !ours(el));
    let shown = false;
    for (const el of extras) {
      if (!watched.has(el)) {
        watched.add(el);
        sizes.observe(el);
        dom.observe(el, { childList: true, attributes: true });
      }
      const frame = el.matches('iframe') ? el : (el.querySelector('iframe') ?? el.shadowRoot?.querySelector('iframe') ?? el);
      const box = frame.getBoundingClientRect();
      if (box.height > 0 && box.width > 0 && getComputedStyle(frame).visibility !== 'hidden') shown = true;
    }
    root.classList.toggle('host-badge', shown);
  };
  const sizes = new ResizeObserver(check);
  const dom = new MutationObserver(check);
  dom.observe(document.body, { childList: true });
  dom.observe(root, { childList: true });
  check();
}
