import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const AssistantButton = variants('AssistantButton', {
  // إضافة / زر المساعد الذكي
  default: ({ className, a }) => (
    <Tap
      className={cx(className, 'bg-action-primary rounded-full outline-[2px] outline-solid outline-surface-sheet')}
      style={{ boxShadow: '0px 4px 12px 0px var(--shadow-brand-28)' }}
      on={a[0]}
      label="المساعد الذكي"
    >
      <Art name="sparkles" className="absolute left-[15px] top-[15px] text-text-on-action" />
    </Tap>
  ),
  // إضافة / زر المساعد الذكي
  'default-2': ({ className }) => (
    <div
      className={cx(className, 'bg-action-primary rounded-full outline-[2px] outline-solid outline-surface-sheet')}
      style={{ boxShadow: '0px 4px 12px 0px var(--shadow-brand-28)' }}
    >
      <Art name="sparkles" className="absolute left-[15px] top-[15px] text-text-on-action" />
    </div>
  ),
});
