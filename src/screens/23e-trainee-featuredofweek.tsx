/** 23e-Trainee-FeaturedOfWeek — Figma 1021:50232 */
import { Art, Screen, StatusBarSpace, TabBar, img } from '../ui';
import { back, go, ref, set, when, eq } from '../lib/actions';
import { TopBar } from '../design-system/components';

export default function Screen23eTraineeFeaturedofweek() {
  return (
    <Screen name="23e-trainee-featuredofweek" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['متميزو الأسبوع']} a={[[back()]]} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[28px] items-center pt-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative shrink-0 flex flex-col gap-[8px] items-center">
          <p className="shrink-0 text-center whitespace-nowrap text-[18px] font-medium leading-[28px] text-text-action">طلاب المعسكرات</p>
          <p className="shrink-0 text-center whitespace-nowrap text-[40px] font-bold leading-[52px] text-text-action">المتميزين</p>
          <div className="relative shrink-0 flex justify-end items-start pt-[8px] pb-[8px] pr-[28px] pl-[28px] bg-action-primary rounded-[14px]">
            <p className="shrink-0 text-center whitespace-nowrap text-[15px] font-medium leading-[22px] text-text-on-action">
              20 - 24 ديسمبر
            </p>
          </div>
        </div>
        <div className="relative w-full wide-row shrink-0 flex flex-wrap gap-[12px] justify-start items-start pt-[24px]">
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المصممة
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">
              لمى المعيذر
            </p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              تصميم تجربة المستخدم
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] bg-type-program rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
            >
              <div
                className="absolute left-[2px] w-[44px] top-[4px] h-[44px]"
                style={{ background: `url(${img('girls-avatars')}) 0% 99.85% / 204.08% 207.38% no-repeat` }}
              />
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المصممة
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">
              سارة الخريجي
            </p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              تصميم تجربة المستخدم
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] bg-type-camp rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
            >
              <div
                className="absolute left-[2px] w-[44px] top-[4px] h-[44px]"
                style={{ background: `url(${img('girls-avatars')}) 0% 3.86% / 204.08% 207.38% no-repeat` }}
              />
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المصممة
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">
              نجود الخالدي
            </p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              تصميم تجربة المستخدم
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] bg-type-webinar rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
            >
              <div
                className="absolute left-[2px] w-[44px] top-[4px] h-[44px]"
                style={{ background: `url(${img('girls-avatars')}) 99.61% 99.85% / 204.08% 207.38% no-repeat` }}
              />
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المصممة
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">
              لينا اليماني
            </p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              تصميم تجربة المستخدم
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] bg-type-meet rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
            >
              <div
                className="absolute left-[2px] w-[44px] top-[4px] h-[44px]"
                style={{ background: `url(${img('girls-avatars')}) 99.61% 0% / 204.08% 207.38% no-repeat` }}
              />
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              الباحثة الأمنية
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">ريم</p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              أساسيات الأمن السيبراني
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] flex justify-center items-center bg-theme-blue-soft rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[22px] font-bold leading-[30px] text-theme-teal-text">ر</p>
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المطوّر
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">فيصل</p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              تطوير تطبيقات الويب
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] flex justify-center items-center bg-theme-teal-soft rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[22px] font-bold leading-[30px] text-theme-blue-text">ف</p>
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المحللة
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">هيا</p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">علم البيانات</p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] flex justify-center items-center bg-surface-brand-soft rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[22px] font-bold leading-[30px] text-text-action">ه</p>
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المهندس
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">
              عبدالرحمن
            </p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              هندسة الذكاء الاصطناعي
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] flex justify-center items-center bg-theme-rose-soft rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[22px] font-bold leading-[30px] text-theme-rose-text">ع</p>
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المختبر
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">خالد</p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              اختبار البرمجيات والأتمتة
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] flex justify-center items-center bg-theme-blue-soft rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[22px] font-bold leading-[30px] text-theme-blue-text">خ</p>
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المطوّرة
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">نورة</p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              تطوير تطبيقات الجوال
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] flex justify-center items-center bg-theme-teal-soft rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[22px] font-bold leading-[30px] text-theme-teal-text">ن</p>
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المهندس
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">تركي</p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">تقنية الشبكات</p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] flex justify-center items-center bg-surface-brand-soft rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[22px] font-bold leading-[30px] text-theme-rose-text">ت</p>
            </div>
          </div>
          <div className="relative w-[170px] shrink-0 flex flex-col gap-[2px] items-start pt-[34px] pb-[14px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
            <p className="shrink-0 relative text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
              المصممة
            </p>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[16px] font-bold leading-[24px] text-text-primary">مها</p>
            <p className="w-full shrink-0 relative text-right text-[11px] font-normal leading-[16px] text-text-action">
              تصميم الشخصيات ثلاثية الأبعاد
            </p>
            <div
              className="absolute origin-top-left w-[48px] h-[48px] left-[108px] top-[-26px] flex justify-center items-center bg-theme-rose-soft rounded-[14px] overflow-hidden"
              style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[22px] font-bold leading-[30px] text-text-action">م</p>
            </div>
          </div>
        </div>
        <p className="shrink-0 text-center whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
          تتحدّث القائمة كل أسبوع من إعلان الأكاديمية
        </p>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={2}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          {
            label: 'اكتشف',
            icon: 'compass',
            on: [when([eq(ref('user/home'), 'guest'), [set('user/home', 'trainee')]], [true, []]), go('10-visitor-activities-all', 'fade')],
          },
          { label: 'مبادراتي', icon: 'route', on: [go('63b2-trainee-journeys-shahad', 'fade')] },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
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
