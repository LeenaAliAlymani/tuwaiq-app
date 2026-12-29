/** 49-Dependent-Home-Under18-Assumption — Figma 168:3727 */
import { Art, MountainProgress, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { back, go, set } from '../lib/actions';
import { Button, SectionHeader } from '../design-system/components';

export default function Screen49DependentHomeUnder18Assumption() {
  return (
    <Screen name="49-dependent-home-under18-assumption" camp="tuwaiq" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[16px] pr-[12px] pl-[12px]">
          <Tap className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center" on={[back()]} label="رجوع">
            <Art name="chevron-right-24" className="relative text-icon-default" />
          </Tap>
          <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
            <Swap
              id={'49-dependent-home-under18-assumption/I1021:51050;626:2462'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-hair-male"
              init="الخيار=2"
              bind={{ الخيار: 'avatar2/hair-m' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div
                  className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]"
                  style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
                />
              </div>
            </Swap>
            <Swap
              id={'49-dependent-home-under18-assumption/I1021:51050;675:3676'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-eyes-plain"
              init="الخيار=5"
              bind={{ الخيار: 'avatar2/eyes' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[27.5px] w-[3.31px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                  <div className="absolute left-[20.11px] w-[2.98px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                  <div
                    className="absolute left-[16.38px] w-[17.64px] top-[26.41px] h-[7.2px]"
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'49-dependent-home-under18-assumption/I1021:51050;626:2466'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-mouth"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/mouth' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                  <div
                    className="absolute left-[19.85px] w-[10.71px] top-[32.04px] h-[3.97px]"
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'49-dependent-home-under18-assumption/I1021:51050;626:2468'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-accessory"
              init="الخيار=0"
              bind={{ الخيار: 'avatar2/accessory' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]" />
              </div>
            </Swap>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start pr-[8px]">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">مرحبًا فهد</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الأحد 20 ديسمبر</p>
          </div>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[28px] items-start pt-[16px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['مهمتي اليوم']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute left-[54px] w-[22px] top-[118px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[88px] w-[18px] top-[140px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[68px] w-[26px] top-[156px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <p className="w-full shrink-0 relative text-right text-[14px] font-semibold leading-[20px] text-text-primary">مهمتك اليوم</p>
            <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">ارسم شخصية لعبتك</p>
            <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
              سلّمها قبل الثلاثاء 22 ديسمبر
            </p>
            <Button
              v="inverse-default-full"
              className="relative w-[150px] min-h-[48px] shrink-0"
              t={['ابدأ المهمة']}
              a={[
                [set('nav/assignment-from', 'dependent'), set('user/home', 'dependent'), go('30-trainee-assignment-submission', 'forward')],
              ]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <MountainProgress
            className="relative w-full h-[214px] shrink-0"
            percent={10}
            title={'بداية الطريق'}
            subtitle={'أول قطعة من الجبل'}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['حصتك القادمة']} />
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[4px] pb-[4px] pr-[14px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary overflow-hidden">
              <div className="relative flex-1 min-w-0 self-stretch min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
                <Art name="calendar-24" className="relative text-icon-default" />
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تصميم المراحل</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    الثلاثاء 22 ديسمبر، 4:00 م، القاعة 2
                  </p>
                </div>
              </div>
              <div className="relative shrink-0 flex justify-start items-center pt-[5px] pb-[5px] pr-[12px] pl-[12px] bg-art-sky rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">قادمة</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <div className="relative w-[64px] shrink-0 h-[64px]">
              <Art name="shape-39" className="absolute left-[5.82px] top-[2.18px]" />
              <Art name="logo-mark-8" className="absolute left-[19.64px] top-[10.91px] text-text-on-action" />
              <p className="absolute left-[10.18px] w-[43.64px] top-[29.82px] h-[13.09px] text-center text-[9.45px] font-semibold leading-[13.09px] text-text-on-action">
                طالب
              </p>
              <div className="absolute left-[10.18px] w-[37.82px] top-[46.55px] h-[13.09px] bg-surface-brand-strong rounded-[2.91px] overflow-hidden">
                <p className="absolute left-[0.73px] w-[30.55px] top-[0.73px] h-[11.64px] text-center text-[8px] font-semibold leading-[11.64px] text-text-on-action">
                  معسكر
                </p>
              </div>
              <div className="absolute left-[40.73px] w-[17.45px] top-[44.36px] h-[17.45px] bg-surface-brand-soft rounded-full outline-[1.09px] outline-solid -outline-offset-[1.09px] outline-art-light-violet" />
              <Art name="award-10" className="absolute left-[44.36px] top-[48px] text-text-action" />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">شارة التأسيسي</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">حصلت عليها هذا الشهر</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Art name="users-2" className="relative text-icon-default" />
            <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
              حسابك مرتبط بولي أمرك عبدالله، ويرى مهامك وحضورك.
            </p>
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
