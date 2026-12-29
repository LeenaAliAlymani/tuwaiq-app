import { Art, StatusBarSpace, Swap, Tap, img, cx } from '../../ui';
import { HeaderChevron } from '../../ui/HeaderChevron';
import { variants } from '../variants';

export const HomeHeader = variants('HomeHeader', {
  // إضافة / Home Header — Kind=Guest
  guest: ({ className, t }) => (
    <div className={cx(className, 'flex flex-col items-start bg-theme-soft')}>
      <StatusBarSpace />
      <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[8px] pb-[16px] pr-[20px] pl-[20px]">
        <Art name="logo-mark" className="relative text-action-primary" />
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{t[0]}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">{t[1]}</p>
        </div>
      </div>
    </div>
  ),
  // إضافة / Home Header — Kind=User
  user: ({ className, t, a }) => (
    <div className={cx(className, 'flex flex-col items-start bg-theme-soft')}>
      <StatusBarSpace />
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[16px] pr-[20px] pl-[20px]">
        <Tap className="relative w-[44px] shrink-0 h-[44px] bg-surface-motif rounded-full overflow-hidden" on={a[0]} label="شخصية المستخدم">
          <Swap
            id={t[0]}
            scale={[160, 160, 0.275, 0.275]}
            set="avatar-hair-female"
            init="الخيار=1"
            bind={{ الخيار: 'avatar2/hair-f' }}
            className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
          >
            <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
              <div
                className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
              />
            </div>
          </Swap>
          <Swap
            id={t[1]}
            scale={[160, 160, 0.275, 0.275]}
            set="avatar-eyes"
            init="الخيار=5"
            bind={{ الخيار: 'avatar2/eyes' }}
            className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
          >
            <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
              <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]">
                <div className="absolute left-[24.01px] w-[2.89px] top-[26.34px] h-[1.6px] bg-[#ffffff] rounded-full" />
                <div className="absolute left-[17.56px] w-[2.6px] top-[26.34px] h-[1.6px] bg-[#ffffff] rounded-full" />
                <div
                  className="absolute left-[14.3px] w-[15.4px] top-[22.5px] h-[6.29px]"
                  style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Swap>
          <Swap
            id={t[2]}
            scale={[160, 160, 0.275, 0.275]}
            set="avatar-mouth"
            init="الخيار=1"
            bind={{ الخيار: 'avatar2/mouth' }}
            className="absolute left-[0px] w-[44px] top-[-0.55px] h-[44px]"
          >
            <div className="absolute left-[0px] w-[44px] top-[-0.55px] h-[44px]">
              <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]">
                <div
                  className="absolute left-[17.33px] w-[9.35px] top-[27.97px] h-[3.47px]"
                  style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Swap>
          <Swap
            id={t[3]}
            scale={[160, 160, 0.275, 0.275]}
            set="avatar-accessory"
            init="الخيار=0"
            bind={{ الخيار: 'avatar2/accessory' }}
            className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
          >
            <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
              <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]" />
            </div>
          </Swap>
        </Tap>
        <HeaderChevron />
        <Tap className="relative flex-1 min-w-0 flex flex-col items-start" on={a[1]}>
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{t[4]}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">{t[5]}</p>
        </Tap>
        <Swap id={t[6]} set="bell" init="State=New" className="relative w-[44px] shrink-0 h-[44px]" on={a[3]}>
          <Tap className="relative w-[44px] shrink-0 h-[44px]" on={a[2]} label="الإشعارات">
            <div className="absolute left-[10px] w-[24px] top-[10px] h-[24px]">
              <Art name="vector" className="absolute left-[3px] top-[2px] text-text-primary" />
            </div>
            <div className="absolute left-[26px] w-[8px] top-[10px] h-[8px] bg-status-alert rounded-full" />
          </Tap>
        </Swap>
      </div>
    </div>
  ),
  // إضافة / Home Header — Kind=User
  'user-2': ({ className, t, a }) => (
    <div className={cx(className, 'flex flex-col items-start bg-theme-soft')}>
      <StatusBarSpace />
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[16px] pr-[20px] pl-[20px]">
        <Tap className="relative w-[44px] shrink-0 h-[44px] bg-surface-motif rounded-full overflow-hidden" on={a[0]} label="شخصية المستخدم">
          <Swap
            id={t[0]}
            scale={[160, 160, 0.275, 0.275]}
            set="avatar-hair-female"
            init="الخيار=1"
            bind={{ الخيار: 'avatar2/hair-f' }}
            className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
          >
            <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
              <div
                className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
              />
            </div>
          </Swap>
          <Swap
            id={t[1]}
            scale={[160, 160, 0.275, 0.275]}
            set="avatar-eyes"
            init="الخيار=5"
            bind={{ الخيار: 'avatar2/eyes' }}
            className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
          >
            <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
              <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]">
                <div className="absolute left-[24.01px] w-[2.89px] top-[26.34px] h-[1.6px] bg-[#ffffff] rounded-full" />
                <div className="absolute left-[17.56px] w-[2.6px] top-[26.34px] h-[1.6px] bg-[#ffffff] rounded-full" />
                <div
                  className="absolute left-[14.3px] w-[15.4px] top-[22.5px] h-[6.29px]"
                  style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Swap>
          <Swap
            id={t[2]}
            scale={[160, 160, 0.275, 0.275]}
            set="avatar-mouth"
            init="الخيار=1"
            bind={{ الخيار: 'avatar2/mouth' }}
            className="absolute left-[0px] w-[44px] top-[-0.55px] h-[44px]"
          >
            <div className="absolute left-[0px] w-[44px] top-[-0.55px] h-[44px]">
              <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]">
                <div
                  className="absolute left-[17.33px] w-[9.35px] top-[27.97px] h-[3.47px]"
                  style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Swap>
          <Swap
            id={t[3]}
            scale={[160, 160, 0.275, 0.275]}
            set="avatar-accessory"
            init="الخيار=0"
            bind={{ الخيار: 'avatar2/accessory' }}
            className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
          >
            <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
              <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]" />
            </div>
          </Swap>
        </Tap>
        <HeaderChevron />
        <Tap className="relative flex-1 min-w-0 flex flex-col items-start" on={a[1]}>
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{t[4]}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">{t[5]}</p>
        </Tap>
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-action-primary rounded-[14px] overflow-hidden"
          on={a[2]}
          label="رمز QR"
        >
          <Art name="qr" className="relative text-text-on-action" />
        </Tap>
        <Swap id={t[6]} set="bell" init="State=New" className="relative w-[44px] shrink-0 h-[44px]" on={a[4]}>
          <Tap className="relative w-[44px] shrink-0 h-[44px]" on={a[3]} label="الإشعارات">
            <div className="absolute left-[10px] w-[24px] top-[10px] h-[24px]">
              <Art name="vector" className="absolute left-[3px] top-[2px] text-text-primary" />
            </div>
            <div className="absolute left-[26px] w-[8px] top-[10px] h-[8px] bg-status-alert rounded-full" />
          </Tap>
        </Swap>
      </div>
    </div>
  ),
});
