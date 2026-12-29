import { Art } from './Art';

/** سهم صغير على صورة المستخدم يوضّح أنها تفتح تبديل الحساب */
export function HeaderChevron() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-[49px] top-[39px] w-[18px] h-[18px] grid place-items-center bg-surface-card rounded-full text-text-action"
      style={{ boxShadow: '0 1px 3px 0 var(--shadow-brand-12)' }}
    >
      <Art name="chevron-down" className="w-[12px] h-[12px]" />
    </span>
  );
}
