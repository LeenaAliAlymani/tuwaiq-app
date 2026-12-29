import { goTo } from '../app/navigation';
import { cx } from '../lib/cx';

/** تنويه أن التطبيق نموذج تخرج، مع مدخل لتجربة كل الأدوار */
export function DemoNote({ raised }: { raised?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => goTo('guide', 'forward')}
      className={cx(
        'tap absolute inset-x-0 mx-auto w-fit h-[32px] px-[12px] text-[12px] leading-[16px] font-medium text-text-secondary',
        raised ? 'bottom-[calc(160px+var(--sab))]' : 'bottom-[calc(6px+var(--sab))]',
      )}
    >
      نموذج مشروع تخرج، لا تُدخل بياناتك الحقيقية. <span className="text-text-action font-semibold">جرّب كل الأدوار</span>
    </button>
  );
}

export function GuideRow() {
  return (
    <button
      type="button"
      onClick={() => goTo('guide', 'forward')}
      className="tap w-full shrink-0 min-h-[56px] rounded-[12px] bg-surface-brand-soft px-[16px] text-start"
    >
      <span className="block text-[16px] leading-[24px] font-semibold text-text-action">دليل النموذج</span>
      <span className="block text-[14px] leading-[20px] text-text-secondary">بدّل الدور أو افتح أي واجهة</span>
    </button>
  );
}
