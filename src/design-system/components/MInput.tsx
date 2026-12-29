import { Art, TextField, cx } from '../../ui';
import { variants } from '../variants';

export const MInput = variants('MInput', {
  // Modern/Input — State=Filled
  filled: ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
        <Art name="users-20" className="relative text-icon-default" />
        <TextField id={t[1]} value={t[2]} label={t[3]} className="text-right font-plex text-[16px] font-normal leading-[24px]" />
      </div>
    </div>
  ),
  // Modern/Input — State=Focus
  focus: ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div
        className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary overflow-hidden"
        style={{ boxShadow: '0px 0px 0px 4px var(--focus-ring)' }}
      >
        <Art name="eye" className="relative text-icon-active" />
        <div className="relative w-[1.5px] shrink-0 h-[22px] bg-action-primary" />
        <TextField id={t[1]} value={t[2]} label={t[3]} className="text-right text-[16px] font-normal leading-[24px]" />
      </div>
    </div>
  ),
  // Modern/Input — State=Filled
  'filled-2': ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
        <Art name="id-card" className="relative text-icon-default" />
        <TextField id={t[1]} value={t[2]} label={t[3]} className="text-right font-plex text-[16px] font-normal leading-[24px]" />
      </div>
    </div>
  ),
  // Modern/Input — State=Filled
  'filled-3': ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{t[0]}</p>
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
        <Art name="eye" className="relative text-icon-default" />
        <TextField id={t[1]} value={t[2]} label={t[3]} className="text-right text-[16px] font-normal leading-[24px]" />
      </div>
    </div>
  ),
});
