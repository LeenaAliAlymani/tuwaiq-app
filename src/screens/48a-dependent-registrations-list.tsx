/** 48a-Dependent-Registrations-List — Figma 311:9410 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, open, ref, set, when, eq, neq, and } from '../lib/actions';
import { TopBar } from '../design-system/components';

export default function Screen48aDependentRegistrationsList() {
  return (
    <Screen name="48a-dependent-registrations-list" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تسجيلاتي']}
        a={[
          [
            when([eq(ref('nav/registrations-from'), 'fahad'), [go('46-parent-childprofile-progress', 'back')]], [true, []]),
            when([eq(ref('nav/registrations-from'), 'noura'), [go('46b-parent-childprofile-noura', 'back')]], [true, []]),
            when([eq(ref('nav/registrations-from'), 'journeys'), [go('63b-shared-journeys-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                معسكر هندسة تطبيقات الذكاء الاصطناعي
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">معسكر</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-theme-blue-text">مسجّل</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">ناشئون</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">4 أسابيع</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الرياض</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">20 ديسمبر</p>
            </div>
          </div>
          <Tap
            className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden"
            on={[go('48b-dependent-status-registered', 'forward')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
              المزيد من التفاصيل
            </p>
            <Art name="arrow-left" className="relative text-text-action" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                برنامج مقدمة في الأمن السيبراني
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">برنامج</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-art-sky rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">مرشّح</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">ناشئون</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">أسبوعان</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الرياض</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">14 ديسمبر</p>
            </div>
          </div>
          <Tap
            className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden"
            on={[go('48c-dependent-status-nominated', 'forward')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
              المزيد من التفاصيل
            </p>
            <Art name="arrow-left" className="relative text-text-action" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                معسكر التقنيات الحديثة والعوالم الافتراضية
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">معسكر</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-success rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">منضم</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">ناشئون</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">7 أسابيع</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الرياض</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">6 ديسمبر</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <Tap
              className="relative flex-1 min-w-0 flex gap-[8px] justify-center items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-surface-card rounded-[10px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-icon-active overflow-hidden"
              on={[
                set('toast/title', 'التقييم يفتح قريبًا'),
                set('toast/body', 'تقدر تقيّم المعسكر بعد ما توصل نسبة الإنجاز 95%.'),
                open('00c-shared-toastoverlay', 'fade'),
              ]}
            >
              <Art name="requests-18" className="relative text-icon-active" />
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">تقييم</p>
            </Tap>
            <Tap
              className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden"
              on={[go('48d-dependent-status-joined', 'forward')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                المزيد من التفاصيل
              </p>
              <Art name="arrow-left" className="relative text-text-action" />
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">برنامج أساسيات لينكس</p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">برنامج</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-error rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-error">مستبعد</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">ناشئون</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">أسبوعان</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الرياض</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">1 ديسمبر</p>
            </div>
          </div>
          <Tap
            className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden"
            on={[go('48e-dependent-status-excluded', 'forward')]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
              المزيد من التفاصيل
            </p>
            <Art name="arrow-left" className="relative text-text-action" />
          </Tap>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={2}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09-guest-home', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          { label: 'اكتشف', icon: 'compass', on: [go('10-visitor-activities-all', 'fade')] },
          {
            label: 'مبادراتي',
            icon: 'route',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09d-guest-journeys', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'fade')]], [true, []]),
              when(
                [and(neq(ref('user/home'), 'guest'), neq(ref('user/home'), 'trainee')), [go('63b-shared-journeys-default', 'fade')]],
                [true, []],
              ),
            ],
          },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09e-guest-profile', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
            ],
          },
        ]}
      />
    </Screen>
  );
}
