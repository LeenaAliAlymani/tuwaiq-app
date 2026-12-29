import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const Favorite = variants('Favorite', {
  // إضافة / Favorite — State=Off
  off: ({ className, a }) => (
    <Tap className={cx(className, 'bg-surface-sheet rounded-full')} on={a[0]} label="المفضلة">
      <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
    </Tap>
  ),
});
