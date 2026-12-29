/** 69b-Themes-DependentHome-Fahad — Figma 171:4543 */
import { Art, MountainProgress, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, open, set } from '../lib/actions';
import { ListRow, SectionHeader } from '../design-system/components';

export default function Screen69bThemesDependenthomeFahad() {
  return (
    <Screen name="69b-themes-dependenthome-fahad" camp="tuwaiq" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-surface-motif opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-surface-motif opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[16px] pr-[12px] pl-[12px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[go('63-shared-profile-roleswitcher', 'back')]}
            label="رجوع"
          >
            <Art name="chevron-right-24" className="relative text-icon-default" />
          </Tap>
          <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
            <Swap
              id={'69b-themes-dependenthome-fahad/I733:22568;626:2462'}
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
              id={'69b-themes-dependenthome-fahad/I733:22568;675:3676'}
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
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat` }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'69b-themes-dependenthome-fahad/I733:22568;626:2466'}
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
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat` }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'69b-themes-dependenthome-fahad/I733:22568;626:2468'}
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
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-p-dependent-theme-color rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-p-dependent-theme-motif overflow-hidden">
          <div className="absolute right-[28px] w-[28px] top-[0px] h-[28px] bg-p-dependent-theme-motif rounded-[4px]" />
          <div className="absolute right-[0px] w-[28px] top-[0px] h-[28px] bg-p-dependent-theme-motif rounded-[4px]" />
          <div className="absolute left-[0px] w-[28px] top-[178px] h-[28px] bg-p-dependent-theme-motif rounded-[4px]" />
          <div className="absolute left-[28px] w-[28px] top-[178px] h-[28px] bg-p-dependent-theme-motif rounded-[4px]" />
          <div className="absolute left-[0px] w-[28px] top-[206px] h-[28px] bg-p-dependent-theme-motif rounded-[4px]" />
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">معسكرك الحالي</p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">باقي 21 يومًا</p>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">برمجة الألعاب</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">أنجزت 10%</p>
            </div>
            <Art name="play-56" className="relative" />
          </div>
          <MountainProgress className="relative w-[319px] h-[94px] shrink-0" percent={10} size="wide" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center"
            on={[set('nav/attendance-from', 'fahad'), set('user/home', 'dependent'), go('26-trainee-attendancelog-default', 'forward')]}
          >
            <Art name="attend-3" className="relative" />
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الحضور</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center"
            on={[set('nav/assignment-from', 'fahad'), set('user/home', 'dependent'), go('30-trainee-assignment-submission', 'forward')]}
          >
            <Art name="folder-2" className="relative" />
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المشاريع</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center"
            on={[
              set('toast/title', 'بدأ التحميل'),
              set('toast/body', 'تلقى الملف في تطبيق الملفات.'),
              open('00c-shared-toastoverlay', 'fade'),
            ]}
          >
            <div className="relative w-[48px] h-[48px] shrink-0 flex justify-center items-center bg-p-dependent-theme-color rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-p-dependent-theme-motif">
              <div className="relative w-[24px] shrink-0 h-[24px]">
                <Art name="vector-6" className="absolute left-[4px] top-[2px] text-icon-default" />
              </div>
            </div>
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الوثائق</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center"
            on={[set('nav/content-from', 'fahad'), set('user/home', 'dependent'), go('29-trainee-content-platform', 'forward')]}
          >
            <Art name="book-2" className="relative" />
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المحتوى</p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader
            v="on"
            className="relative w-full min-h-[44px] shrink-0"
            t={['جدول اليوم', 'عرض المزيد']}
            a={[[set('nav/events-from', 'fahad'), set('user/home', 'dependent'), go('15-shared-keyevents-list', 'forward')]]}
          />
          <ListRow
            v="chevron-4"
            className="relative w-full shrink-0"
            t={['تصميم المراحل', '4:00 م، القاعة 2']}
            a={[[set('nav/events-from', 'fahad'), set('user/home', 'dependent'), go('15-shared-keyevents-list', 'forward')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-p-dependent-theme-color rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-p-dependent-theme-motif overflow-hidden">
          <div className="absolute left-[0px] w-[28px] top-[48px] h-[28px] bg-p-dependent-theme-motif rounded-[4px]" />
          <div className="absolute left-[28px] w-[28px] top-[48px] h-[28px] bg-p-dependent-theme-motif rounded-[4px]" />
          <div className="absolute left-[0px] w-[28px] top-[76px] h-[28px] bg-p-dependent-theme-motif rounded-[4px]" />
          <p className="w-full shrink-0 relative text-right text-[14px] font-semibold leading-[20px] text-theme-text">محطتك القادمة</p>
          <p className="w-full shrink-0 relative text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأسبوع 2</p>
          <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
            أكمل مشروع هذا الأسبوع لتفتحها.
          </p>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
