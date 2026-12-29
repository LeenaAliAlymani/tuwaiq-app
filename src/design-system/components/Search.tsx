import { Art, Tap, TextField, cx } from '../../ui';
import { variants } from '../variants';

export const Search = variants('Search', {
  // إضافة / Search — State=Default
  default: ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[8px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
      )}
      on={a[0]}
    >
      <Art name="search" className="relative text-icon-default" />
      <p className="flex-1 min-w-0 text-right truncate text-[16px] font-normal leading-[24px] text-text-secondary">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Search — State=Default
  'default-2': ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex gap-[8px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
      )}
    >
      <Art name="search" className="relative text-icon-default" />
      <TextField id={t[0]} placeholder={t[1]} label={t[2]} search className="text-right text-[16px] font-normal leading-[24px]" />
    </div>
  ),
});
