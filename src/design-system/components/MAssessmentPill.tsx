import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const MAssessmentPill = variants('MAssessmentPill', {
  // Modern/Assessment Pill
  default: ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex justify-start items-center pt-[12px] pb-[12px] pr-[18px] pl-[60px] bg-surface-brand-soft rounded-[20px] outline-[3px] outline-solid outline-surface-card',
      )}
      style={{ boxShadow: '0px 6px 24px 0px #7359f238' }}
      on={a[0]}
    >
      <p className="shrink-0 relative text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-action">{t[0]}</p>
      <Art
        name="game"
        className="absolute origin-top-left left-[26px] top-[-14px]"
        style={{ transform: 'matrix(0.98, 0.21, -0.21, 0.98, 0, 0)' }}
      />
      <Art
        name="presentation"
        className="absolute origin-top-left left-[6px] top-[4px]"
        style={{ transform: 'matrix(0.98, -0.17, 0.17, 0.98, 0, 0)' }}
      />
    </Tap>
  ),
});
