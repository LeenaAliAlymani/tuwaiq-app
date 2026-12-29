import { img, cx } from '../../ui';
import { variants } from '../variants';

export const AvatarMouth = variants('AvatarMouth', {
  // إضافة / شخصية مبسطة / فم — الخيار=1
  '1': ({ className }) => (
    <div className={cx(className, '')}>
      <div className="absolute left-[0px] w-[560px] top-[0px] bottom-[0px]">
        <div
          className="absolute left-[220.5px] w-[119px] top-[355.95px] h-[44.1px]"
          style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
        />
      </div>
    </div>
  ),
  // إضافة / شخصية مبسطة / فم — الخيار=2
  '2': ({ className }) => (
    <div className={cx(className, '')}>
      <div className="absolute left-[0px] w-[560px] top-[0px] bottom-[0px]">
        <div
          className="absolute left-[220.5px] w-[119px] top-[355.95px] h-[44.1px]"
          style={{ background: `url(${img('face-mouths')}) 49.99% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
        />
      </div>
    </div>
  ),
  // إضافة / شخصية مبسطة / فم — الخيار=3
  '3': ({ className }) => (
    <div className={cx(className, '')}>
      <div className="absolute left-[0px] w-[560px] top-[0px] bottom-[0px]">
        <div
          className="absolute left-[220.5px] w-[119px] top-[355.95px] h-[44.1px]"
          style={{ background: `url(${img('face-mouths')}) 100% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
        />
      </div>
    </div>
  ),
  // إضافة / شخصية مبسطة / فم — الخيار=4
  '4': ({ className }) => (
    <div className={cx(className, '')}>
      <div className="absolute left-[0px] w-[560px] top-[0px] bottom-[0px]">
        <div
          className="absolute left-[220.5px] w-[119px] top-[355.95px] h-[44.1px]"
          style={{ background: `url(${img('face-mouths')}) 0% 74.43% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
        />
      </div>
    </div>
  ),
  // إضافة / شخصية مبسطة / فم — الخيار=5
  '5': ({ className }) => (
    <div className={cx(className, '')}>
      <div className="absolute left-[0px] w-[560px] top-[0px] bottom-[0px]">
        <div
          className="absolute left-[220.5px] w-[119px] top-[355.95px] h-[44.1px]"
          style={{ background: `url(${img('face-mouths')}) 49.99% 74.43% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
        />
      </div>
    </div>
  ),
  // إضافة / شخصية مبسطة / فم — الخيار=6
  '6': ({ className }) => (
    <div className={cx(className, '')}>
      <div className="absolute left-[0px] w-[560px] top-[0px] bottom-[0px]">
        <div
          className="absolute left-[220.5px] w-[119px] top-[355.95px] h-[44.1px]"
          style={{ background: `url(${img('face-mouths')}) 100% 74.43% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
        />
      </div>
    </div>
  ),
});
