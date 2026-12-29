import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const MIconButton = variants('MIconButton', {
  // Modern/Icon Button — Style=Outline
  outline: ({ className, a }) => (
    <Tap
      className={cx(
        className,
        'flex justify-center items-center bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
      on={a[0]}
      label="الدخول ببصمة الوجه"
    >
      <Art name="face" className="relative text-icon-active" />
    </Tap>
  ),
});
