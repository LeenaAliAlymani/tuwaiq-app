import { Art, SelectField, Tap, TextField, cx } from '../../ui';
import { variants } from '../variants';

export const Input = variants('Input', {
  // إضافة / Input — State=Filled
  filled: ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
        <TextField id={t[1]} value={t[2]} label={t[3]} className="text-right text-[16px] font-normal leading-[24px]" />
      </div>
    </div>
  ),
  // إضافة / Input — State=Filled
  'filled-2': ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
        <SelectField id={t[1]} value={t[2]} label={t[3]} className="text-right text-[16px] font-normal leading-[24px]" />
        <Art name="chevron-down-20" className="relative text-icon-default" />
      </div>
    </div>
  ),
  // إضافة / Input — State=Filled
  'filled-3': ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
        <TextField id={t[1]} value={t[2]} label={t[3]} className="text-right text-[16px] font-normal leading-[24px]" />
        <Art name="calendar" className="relative text-icon-default" />
      </div>
    </div>
  ),
  // إضافة / Input — State=Filled
  'filled-4': ({ className }) => <div className={cx(className, 'flex flex-col gap-[8px] items-start')} />,
  // إضافة / Input — State=Filled
  'filled-5': ({ className, t, a }) => (
    <Tap className={cx(className, 'flex flex-col gap-[8px] items-start')} on={a[0]}>
      <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
        <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">{t[1]}</p>
        <Art name="calendar" className="relative text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / Input — State=Focused
  focused: ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div
        className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
        style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
      >
        <TextField id={t[1]} value={t[2]} label={t[3]} className="text-right text-[16px] font-normal leading-[24px]" />
      </div>
    </div>
  ),
  // إضافة / Input — State=Disabled
  disabled: ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[12px] pl-[12px] bg-surface-disabled rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
        <TextField id={t[1]} value={t[2]} label={t[3]} locked className="text-right text-[16px] font-normal leading-[24px]" />
      </div>
      <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center">
        <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[4]}</p>
      </div>
    </div>
  ),
});
