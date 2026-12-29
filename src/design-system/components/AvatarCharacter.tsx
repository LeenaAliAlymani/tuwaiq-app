import { Swap, Tap, img, cx } from '../../ui';
import { variants } from '../variants';

export const AvatarCharacter = variants('AvatarCharacter', {
  // إضافة / شخصية مبسطة — الجنس=ذكر
  default: ({ className, t }) => (
    <div className={cx(className, 'bg-surface-motif rounded-full overflow-hidden')}>
      <Swap
        id={t[0]}
        scale={[160, 160, 0.7559999999999999, 0.7559999999999999]}
        set="avatar-hair-male"
        init="الخيار=2"
        bind={{ الخيار: 'avatar2/hair-m' }}
        className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]"
      >
        <div className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]">
          <div
            className="absolute left-[0px] w-[120.96px] top-[0px] bottom-[0px]"
            style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
          />
        </div>
      </Swap>
      <Swap
        id={t[1]}
        scale={[160, 160, 0.7559999999999999, 0.7559999999999999]}
        set="avatar-eyes-plain"
        init="الخيار=5"
        bind={{ الخيار: 'avatar2/eyes' }}
        className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]"
      >
        <div className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]">
          <div className="absolute left-[0px] w-[120.96px] top-[0px] bottom-[0px]">
            <div className="absolute left-[66.01px] w-[7.95px] top-[73.92px] h-[4.41px] bg-[#ffffff] rounded-full" />
            <div className="absolute left-[48.26px] w-[7.15px] top-[73.92px] h-[4.41px] bg-[#ffffff] rounded-full" />
            <div
              className="absolute left-[39.31px] w-[42.34px] top-[63.37px] h-[17.28px]"
              style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[2]}
        scale={[160, 160, 0.7559999999999999, 0.7559999999999999]}
        set="avatar-mouth"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/mouth' }}
        className="absolute left-[-12.48px] w-[120.96px] top-[-12.42px] h-[120.96px]"
      >
        <div className="absolute left-[-12.48px] w-[120.96px] top-[-12.42px] h-[120.96px]">
          <div className="absolute left-[0px] w-[120.96px] top-[0px] bottom-[0px]">
            <div
              className="absolute left-[47.63px] w-[25.7px] top-[76.89px] h-[9.53px]"
              style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[3]}
        scale={[160, 160, 0.7559999999999999, 0.7559999999999999]}
        set="avatar-accessory"
        init="الخيار=0"
        bind={{ الخيار: 'avatar2/accessory' }}
        className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]"
      >
        <div className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]">
          <div className="absolute left-[0px] w-[120.96px] top-[0px] bottom-[0px]" />
        </div>
      </Swap>
    </div>
  ),
  // إضافة / شخصية مبسطة — الجنس=ذكر
  'default-2': ({ className, t, a }) => (
    <Tap className={cx(className, 'bg-surface-motif rounded-full overflow-hidden')} on={a[0]} label="شخصيتي">
      <Swap
        id={t[0]}
        scale={[160, 160, 0.7559999999999999, 0.7559999999999999]}
        set="avatar-hair-male"
        init="الخيار=2"
        bind={{ الخيار: 'avatar2/hair-m' }}
        className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]"
      >
        <div className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]">
          <div
            className="absolute left-[0px] w-[120.96px] top-[0px] bottom-[0px]"
            style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
          />
        </div>
      </Swap>
      <Swap
        id={t[1]}
        scale={[160, 160, 0.7559999999999999, 0.7559999999999999]}
        set="avatar-eyes-plain"
        init="الخيار=5"
        bind={{ الخيار: 'avatar2/eyes' }}
        className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]"
      >
        <div className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]">
          <div className="absolute left-[0px] w-[120.96px] top-[0px] bottom-[0px]">
            <div className="absolute left-[66.01px] w-[7.95px] top-[73.92px] h-[4.41px] bg-[#ffffff] rounded-full" />
            <div className="absolute left-[48.26px] w-[7.15px] top-[73.92px] h-[4.41px] bg-[#ffffff] rounded-full" />
            <div
              className="absolute left-[39.31px] w-[42.34px] top-[63.37px] h-[17.28px]"
              style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[2]}
        scale={[160, 160, 0.7559999999999999, 0.7559999999999999]}
        set="avatar-mouth"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/mouth' }}
        className="absolute left-[-12.48px] w-[120.96px] top-[-12.42px] h-[120.96px]"
      >
        <div className="absolute left-[-12.48px] w-[120.96px] top-[-12.42px] h-[120.96px]">
          <div className="absolute left-[0px] w-[120.96px] top-[0px] bottom-[0px]">
            <div
              className="absolute left-[47.63px] w-[25.7px] top-[76.89px] h-[9.53px]"
              style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[3]}
        scale={[160, 160, 0.7559999999999999, 0.7559999999999999]}
        set="avatar-accessory"
        init="الخيار=0"
        bind={{ الخيار: 'avatar2/accessory' }}
        className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]"
      >
        <div className="absolute left-[-12.48px] w-[120.96px] top-[-16.2px] h-[120.96px]">
          <div className="absolute left-[0px] w-[120.96px] top-[0px] bottom-[0px]" />
        </div>
      </Swap>
    </Tap>
  ),
  // إضافة / شخصية مبسطة — الجنس=أنثى
  'default-3': ({ className, t, a }) => (
    <Tap className={cx(className, 'bg-surface-motif rounded-full overflow-hidden')} on={a[0]} label="شخصيتي">
      <Swap
        id={t[0]}
        scale={[160, 160, 0.6, 0.6]}
        set="avatar-hair-female"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/hair-f' }}
        className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]"
      >
        <div className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]">
          <div
            className="absolute left-[0px] w-[96px] top-[0px] bottom-[0px]"
            style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
          />
        </div>
      </Swap>
      <Swap
        id={t[1]}
        scale={[160, 160, 0.6, 0.6]}
        set="avatar-eyes"
        init="الخيار=5"
        bind={{ الخيار: 'avatar2/eyes' }}
        className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]"
      >
        <div className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]">
          <div className="absolute left-[0px] w-[96px] top-[0px] bottom-[0px]">
            <div className="absolute left-[52.39px] w-[6.31px] top-[57.46px] h-[3.5px] bg-[#ffffff] rounded-full" />
            <div className="absolute left-[38.3px] w-[5.68px] top-[57.46px] h-[3.5px] bg-[#ffffff] rounded-full" />
            <div
              className="absolute left-[31.2px] w-[33.6px] top-[49.1px] h-[13.71px]"
              style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[2]}
        scale={[160, 160, 0.6, 0.6]}
        set="avatar-mouth"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/mouth' }}
        className="absolute left-[0px] w-[96px] top-[-1.2px] h-[96px]"
      >
        <div className="absolute left-[0px] w-[96px] top-[-1.2px] h-[96px]">
          <div className="absolute left-[0px] w-[96px] top-[0px] bottom-[0px]">
            <div
              className="absolute left-[37.8px] w-[20.4px] top-[61.02px] h-[7.56px]"
              style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[3]}
        scale={[160, 160, 0.6, 0.6]}
        set="avatar-accessory"
        init="الخيار=0"
        bind={{ الخيار: 'avatar2/accessory' }}
        className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]"
      >
        <div className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]">
          <div className="absolute left-[0px] w-[96px] top-[0px] bottom-[0px]" />
        </div>
      </Swap>
    </Tap>
  ),
  // إضافة / شخصية مبسطة — الجنس=أنثى
  'default-4': ({ className, t }) => (
    <div className={cx(className, 'bg-surface-motif rounded-full overflow-hidden')}>
      <Swap
        id={t[0]}
        scale={[160, 160, 0.75, 0.75]}
        set="avatar-hair-female"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/hair-f' }}
        className="absolute left-[0px] w-[120px] top-[-5.25px] h-[120px]"
      >
        <div className="absolute left-[0px] w-[120px] top-[-5.25px] h-[120px]">
          <div
            className="absolute left-[0px] w-[120px] top-[0px] bottom-[0px]"
            style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
          />
        </div>
      </Swap>
      <Swap
        id={t[1]}
        scale={[160, 160, 0.75, 0.75]}
        set="avatar-eyes"
        init="الخيار=5"
        bind={{ الخيار: 'avatar2/eyes' }}
        className="absolute left-[0px] w-[120px] top-[-5.25px] h-[120px]"
      >
        <div className="absolute left-[0px] w-[120px] top-[-5.25px] h-[120px]">
          <div className="absolute left-[0px] w-[120px] top-[0px] bottom-[0px]">
            <div className="absolute left-[65.49px] w-[7.89px] top-[71.83px] h-[4.37px] bg-[#ffffff] rounded-full" />
            <div className="absolute left-[47.88px] w-[7.1px] top-[71.83px] h-[4.37px] bg-[#ffffff] rounded-full" />
            <div
              className="absolute left-[39px] w-[42px] top-[61.37px] h-[17.14px]"
              style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[2]}
        scale={[160, 160, 0.75, 0.75]}
        set="avatar-mouth"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/mouth' }}
        className="absolute left-[0px] w-[120px] top-[-1.5px] h-[120px]"
      >
        <div className="absolute left-[0px] w-[120px] top-[-1.5px] h-[120px]">
          <div className="absolute left-[0px] w-[120px] top-[0px] bottom-[0px]">
            <div
              className="absolute left-[47.25px] w-[25.5px] top-[76.27px] h-[9.45px]"
              style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[3]}
        scale={[160, 160, 0.75, 0.75]}
        set="avatar-accessory"
        init="الخيار=0"
        bind={{ الخيار: 'avatar2/accessory' }}
        className="absolute left-[0px] w-[120px] top-[-5.25px] h-[120px]"
      >
        <div className="absolute left-[0px] w-[120px] top-[-5.25px] h-[120px]">
          <div className="absolute left-[0px] w-[120px] top-[0px] bottom-[0px]" />
        </div>
      </Swap>
    </div>
  ),
  // إضافة / شخصية مبسطة — الجنس=ذكر
  'default-5': ({ className, t }) => (
    <div className={cx(className, 'bg-surface-motif rounded-full overflow-hidden')}>
      <Swap
        id={t[0]}
        scale={[160, 160, 0.945, 0.945]}
        set="avatar-hair-male"
        init="الخيار=2"
        bind={{ الخيار: 'avatar2/hair-m' }}
        className="absolute left-[-15.6px] w-[151.2px] top-[-20.25px] h-[151.2px]"
      >
        <div className="absolute left-[-15.6px] w-[151.2px] top-[-20.25px] h-[151.2px]">
          <div
            className="absolute left-[0px] w-[151.2px] top-[0px] bottom-[0px]"
            style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
          />
        </div>
      </Swap>
      <Swap
        id={t[1]}
        scale={[160, 160, 0.945, 0.945]}
        set="avatar-eyes-plain"
        init="الخيار=5"
        bind={{ الخيار: 'avatar2/eyes' }}
        className="absolute left-[-15.6px] w-[151.2px] top-[-20.25px] h-[151.2px]"
      >
        <div className="absolute left-[-15.6px] w-[151.2px] top-[-20.25px] h-[151.2px]">
          <div className="absolute left-[0px] w-[151.2px] top-[0px] bottom-[0px]">
            <div className="absolute left-[82.51px] w-[9.94px] top-[92.39px] h-[5.51px] bg-[#ffffff] rounded-full" />
            <div className="absolute left-[60.33px] w-[8.94px] top-[92.39px] h-[5.51px] bg-[#ffffff] rounded-full" />
            <div
              className="absolute left-[49.14px] w-[52.92px] top-[79.22px] h-[21.6px]"
              style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[2]}
        scale={[160, 160, 0.945, 0.945]}
        set="avatar-mouth"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/mouth' }}
        className="absolute left-[-15.6px] w-[151.2px] top-[-15.53px] h-[151.2px]"
      >
        <div className="absolute left-[-15.6px] w-[151.2px] top-[-15.53px] h-[151.2px]">
          <div className="absolute left-[0px] w-[151.2px] top-[0px] bottom-[0px]">
            <div
              className="absolute left-[59.54px] w-[32.13px] top-[96.11px] h-[11.91px]"
              style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[3]}
        scale={[160, 160, 0.945, 0.945]}
        set="avatar-accessory"
        init="الخيار=0"
        bind={{ الخيار: 'avatar2/accessory' }}
        className="absolute left-[-15.6px] w-[151.2px] top-[-20.25px] h-[151.2px]"
      >
        <div className="absolute left-[-15.6px] w-[151.2px] top-[-20.25px] h-[151.2px]">
          <div className="absolute left-[0px] w-[151.2px] top-[0px] bottom-[0px]" />
        </div>
      </Swap>
    </div>
  ),
  // إضافة / شخصية مبسطة — الجنس=أنثى
  'default-6': ({ className, t }) => (
    <div className={cx(className, 'bg-surface-motif rounded-[80px] overflow-hidden')}>
      <Swap
        id={t[0]}
        scale={[160, 160, 1.2, 1.2]}
        set="avatar-hair-female"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/hair-f' }}
        className="absolute left-[0px] w-[192px] top-[-8.4px] h-[192px]"
      >
        <div className="absolute left-[0px] w-[192px] top-[-8.4px] h-[192px]">
          <div
            className="absolute left-[0px] w-[192px] top-[0px] bottom-[0px]"
            style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
          />
        </div>
      </Swap>
      <Swap
        id={t[1]}
        scale={[160, 160, 1.2, 1.2]}
        set="avatar-eyes"
        init="الخيار=5"
        bind={{ الخيار: 'avatar2/eyes' }}
        className="absolute left-[0px] w-[192px] top-[-8.4px] h-[192px]"
      >
        <div className="absolute left-[0px] w-[192px] top-[-8.4px] h-[192px]">
          <div className="absolute left-[0px] w-[192px] top-[0px] bottom-[0px]">
            <div className="absolute left-[104.78px] w-[12.62px] top-[114.93px] h-[6.99px] bg-[#ffffff] rounded-full" />
            <div className="absolute left-[76.61px] w-[11.36px] top-[114.93px] h-[6.99px] bg-[#ffffff] rounded-full" />
            <div
              className="absolute left-[62.4px] w-[67.2px] top-[98.19px] h-[27.43px]"
              style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[2]}
        scale={[160, 160, 1.2, 1.2]}
        set="avatar-mouth"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/mouth' }}
        className="absolute left-[0px] w-[192px] top-[-2.4px] h-[192px]"
      >
        <div className="absolute left-[0px] w-[192px] top-[-2.4px] h-[192px]">
          <div className="absolute left-[0px] w-[192px] top-[0px] bottom-[0px]">
            <div
              className="absolute left-[75.6px] w-[40.8px] top-[122.04px] h-[15.12px]"
              style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[3]}
        scale={[160, 160, 1.2, 1.2]}
        set="avatar-accessory"
        init="الخيار=0"
        bind={{ الخيار: 'avatar2/accessory' }}
        className="absolute left-[0px] w-[192px] top-[-8.4px] h-[192px]"
      >
        <div className="absolute left-[0px] w-[192px] top-[-8.4px] h-[192px]">
          <div className="absolute left-[0px] w-[192px] top-[0px] bottom-[0px]" />
        </div>
      </Swap>
    </div>
  ),
  // إضافة / شخصية مبسطة — الجنس=ذكر
  'default-7': ({ className, t }) => (
    <div className={cx(className, 'bg-surface-motif rounded-[80px] overflow-hidden')}>
      <Swap
        id={t[0]}
        scale={[160, 160, 1.5119999999999998, 1.5119999999999998]}
        set="avatar-hair-male"
        init="الخيار=2"
        bind={{ الخيار: 'avatar2/hair-m' }}
        className="absolute left-[-24.96px] w-[241.92px] top-[-32.4px] h-[241.92px]"
      >
        <div className="absolute left-[-24.96px] w-[241.92px] top-[-32.4px] h-[241.92px]">
          <div
            className="absolute left-[0px] w-[241.92px] top-[0px] bottom-[0px]"
            style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
          />
        </div>
      </Swap>
      <Swap
        id={t[1]}
        scale={[160, 160, 1.5119999999999998, 1.5119999999999998]}
        set="avatar-eyes-plain"
        init="الخيار=5"
        bind={{ الخيار: 'avatar2/eyes' }}
        className="absolute left-[-24.96px] w-[241.92px] top-[-32.4px] h-[241.92px]"
      >
        <div className="absolute left-[-24.96px] w-[241.92px] top-[-32.4px] h-[241.92px]">
          <div className="absolute left-[0px] w-[241.92px] top-[0px] bottom-[0px]">
            <div className="absolute left-[132.02px] w-[15.9px] top-[147.83px] h-[8.81px] bg-[#ffffff] rounded-full" />
            <div className="absolute left-[96.53px] w-[14.31px] top-[147.83px] h-[8.81px] bg-[#ffffff] rounded-full" />
            <div
              className="absolute left-[78.62px] w-[84.67px] top-[126.75px] h-[34.56px]"
              style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[2]}
        scale={[160, 160, 1.5119999999999998, 1.5119999999999998]}
        set="avatar-mouth"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/mouth' }}
        className="absolute left-[-24.96px] w-[241.92px] top-[-24.84px] h-[241.92px]"
      >
        <div className="absolute left-[-24.96px] w-[241.92px] top-[-24.84px] h-[241.92px]">
          <div className="absolute left-[0px] w-[241.92px] top-[0px] bottom-[0px]">
            <div
              className="absolute left-[95.26px] w-[51.41px] top-[153.77px] h-[19.05px]"
              style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[3]}
        scale={[160, 160, 1.5119999999999998, 1.5119999999999998]}
        set="avatar-accessory"
        init="الخيار=0"
        bind={{ الخيار: 'avatar2/accessory' }}
        className="absolute left-[-24.96px] w-[241.92px] top-[-32.4px] h-[241.92px]"
      >
        <div className="absolute left-[-24.96px] w-[241.92px] top-[-32.4px] h-[241.92px]">
          <div className="absolute left-[0px] w-[241.92px] top-[0px] bottom-[0px]" />
        </div>
      </Swap>
    </div>
  ),
  // إضافة / شخصية مبسطة — الجنس=أنثى
  'default-8': ({ className, t }) => (
    <div className={cx(className, 'bg-surface-motif rounded-full overflow-hidden')}>
      <Swap
        id={t[0]}
        scale={[160, 160, 0.6, 0.6]}
        set="avatar-hair-female"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/hair-f' }}
        className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]"
      >
        <div className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]">
          <div
            className="absolute left-[0px] w-[96px] top-[0px] bottom-[0px]"
            style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
          />
        </div>
      </Swap>
      <Swap
        id={t[1]}
        scale={[160, 160, 0.6, 0.6]}
        set="avatar-eyes"
        init="الخيار=5"
        bind={{ الخيار: 'avatar2/eyes' }}
        className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]"
      >
        <div className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]">
          <div className="absolute left-[0px] w-[96px] top-[0px] bottom-[0px]">
            <div className="absolute left-[52.39px] w-[6.31px] top-[57.46px] h-[3.5px] bg-[#ffffff] rounded-full" />
            <div className="absolute left-[38.3px] w-[5.68px] top-[57.46px] h-[3.5px] bg-[#ffffff] rounded-full" />
            <div
              className="absolute left-[31.2px] w-[33.6px] top-[49.1px] h-[13.71px]"
              style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[2]}
        scale={[160, 160, 0.6, 0.6]}
        set="avatar-mouth"
        init="الخيار=1"
        bind={{ الخيار: 'avatar2/mouth' }}
        className="absolute left-[0px] w-[96px] top-[-1.2px] h-[96px]"
      >
        <div className="absolute left-[0px] w-[96px] top-[-1.2px] h-[96px]">
          <div className="absolute left-[0px] w-[96px] top-[0px] bottom-[0px]">
            <div
              className="absolute left-[37.8px] w-[20.4px] top-[61.02px] h-[7.56px]"
              style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
            />
          </div>
        </div>
      </Swap>
      <Swap
        id={t[3]}
        scale={[160, 160, 0.6, 0.6]}
        set="avatar-accessory"
        init="الخيار=0"
        bind={{ الخيار: 'avatar2/accessory' }}
        className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]"
      >
        <div className="absolute left-[0px] w-[96px] top-[-4.2px] h-[96px]">
          <div className="absolute left-[0px] w-[96px] top-[0px] bottom-[0px]" />
        </div>
      </Swap>
    </div>
  ),
});
