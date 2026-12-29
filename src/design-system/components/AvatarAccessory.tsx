import { img, cx } from '../../ui';
import { variants } from '../variants';

export const AvatarAccessory = variants('AvatarAccessory', {
  // إضافة / شخصية مبسطة / إكسسوار — الخيار=1
  '1': ({ className }) => (
    <div className={cx(className, '')}>
      <div
        className="absolute left-[0px] w-[250px] top-[0px] bottom-[0px]"
        style={{ background: `url(${img('glasses-round')}) center / contain no-repeat` }}
      />
    </div>
  ),
  // إضافة / شخصية مبسطة / إكسسوار — الخيار=2
  '2': ({ className }) => (
    <div className={cx(className, '')}>
      <div
        className="absolute left-[0px] w-[250px] top-[0px] bottom-[0px]"
        style={{ background: `url(${img('glasses-square')}) center / contain no-repeat` }}
      />
    </div>
  ),
  // إضافة / شخصية مبسطة / إكسسوار — الخيار=6
  '6': ({ className }) => (
    <div className={cx(className, '')}>
      <div
        className="absolute left-[0px] w-[250px] top-[0px] bottom-[0px]"
        style={{ background: `url(${img('sunglasses')}) center / contain no-repeat` }}
      />
    </div>
  ),
});
