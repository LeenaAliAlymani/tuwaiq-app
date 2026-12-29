import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const FilterChip = variants('FilterChip', {
  // إضافة / Filter Chip — State=Selected
  selected: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full')}>
      <Art name="check-2" className="relative text-text-on-action" />
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">{t[0]}</p>
    </div>
  ),
  // إضافة / Filter Chip — State=Default
  default: ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
      )}
    >
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
    </div>
  ),
  // إضافة / Filter Chip — State=Selected
  'selected-2': ({ className, t, a }) => (
    <Tap
      className={cx(className, 'flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full')}
      on={a[0]}
    >
      <Art name="check-2" className="relative text-text-on-action" />
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Filter Chip — State=Default
  'default-2': ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
      )}
      on={a[0]}
    >
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
    </Tap>
  ),
});
