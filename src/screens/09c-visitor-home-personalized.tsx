/** 09c-Visitor-Home-Personalized — Figma 386:25799 */
import { Art, Screen, TabBar, Tap, img } from '../ui';
import { go, open, set } from '../lib/actions';
import {
  Button,
  CoverAi,
  CoverCyber,
  CoverData,
  CoverWeb,
  Favorite,
  HomeHeader,
  Search,
  SectionHeader,
  StatusTag,
} from '../design-system/components';

export default function Screen09cVisitorHomePersonalized() {
  return (
    <Screen name="09c-visitor-home-personalized" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <HomeHeader v="guest" className="relative w-full shrink-0 bleed-bar" t={['أهلًا بك', 'اكتشف ما يناسبك']} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[28px] items-start pt-[16px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <Search
              v="default"
              className="relative flex-1 min-w-0 min-h-[48px]"
              t={['ابحث عن معسكر أو برنامج']}
              a={[[set('nav/search-from', 'personal'), set('user/home', 'guest'), go('10c-shared-search-default', 'fade')]]}
            />
            <Tap
              className="relative w-[48px] shrink-0 h-[48px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[
                set('nav/guest-home', 'personalized'),
                set('nav/filter-from', 'personal'),
                open('sheet-11-visitor-filter-sheet', 'sheet'),
              ]}
              label="تصفية"
            >
              <Art name="filter" className="relative text-icon-default" />
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['اهتماماتك']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute left-[54px] w-[22px] top-[82px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[88px] w-[18px] top-[104px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[68px] w-[26px] top-[120px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">
              رئيسيتك صارت على اهتماماتك
            </p>
            <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
              علم البيانات والذكاء الاصطناعي · تطوير البرمجيات والتطبيقات
            </p>
            <Button
              v="inverse-default-full"
              className="relative w-[150px] min-h-[44px] shrink-0"
              t={['تعديل اهتماماتي']}
              a={[[set('nav/interests-from', 'personal'), set('user/home', 'guest'), go('05-firstlaunch-interests-selected', 'fade')]]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['مقترحة لك حسب اهتماماتك', 'عرض الكل']}
              a={[[set('nav/guest-home', 'personalized'), set('user/home', 'guest'), go('10-visitor-activities-all', 'forward')]]}
            />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] items-start pb-[10px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
            <Tap
              className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('nav/details-from', 'personal'), set('user/home', 'guest'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverAi v="default" className="relative w-full h-[100px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex justify-between items-center">
                  <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
                  </div>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر هندسة الذكاء الاصطناعي
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    21 أسبوعًا، حضوري في الرياض
                  </p>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
              </div>
            </Tap>
            <Tap
              className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('user/home', 'guest'), set('nav/details-from', 'personal'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverCyber v="default" className="relative w-full h-[100px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex justify-between items-center">
                  <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-program rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">برنامج</p>
                  </div>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    برنامج مقدمة في الأمن السيبراني
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    أسبوعان، حضوري في الرياض
                  </p>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
              </div>
            </Tap>
            <Tap
              className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('nav/details-from', 'personal'), set('user/home', 'guest'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverWeb v="default" className="relative w-full h-[100px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex justify-between items-center">
                  <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
                  </div>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر استخدام الذكاء الاصطناعي في تطوير تطبيقات الويب
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    14 أسبوعًا، حضوري في الرياض
                  </p>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  يبدأ الأحد 14 فبراير
                </p>
              </div>
            </Tap>
            <Tap
              className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('nav/details-from', 'personal'), set('user/home', 'guest'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverData v="default" className="relative w-full h-[100px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex justify-between items-center">
                  <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
                  </div>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر هندسة الذكاء الاصطناعي
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    21 أسبوعًا، حضوري في الرياض
                  </p>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
              </div>
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['أهم أحداث الأسبوع', 'عرض الكل']}
              a={[[set('nav/events-from', 'guest-personalized'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[14px] items-start pt-[18px] pb-[18px] pr-[18px] pl-[18px] bg-surface-base rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/events-from', 'guest-personalized'), set('user/home', 'guest'), go('23e-trainee-featuredofweek', 'forward')]}
            >
              <div className="absolute left-[250px] w-[30px] top-[6px] h-[30px] bg-surface-brand-soft rounded-[4px]" />
              <div className="absolute left-[226px] w-[18px] top-[30px] h-[18px] bg-surface-brand-soft rounded-[4px]" />
              <div className="absolute left-[8px] w-[24px] top-[150px] h-[24px] bg-surface-brand-soft rounded-[4px]" />
              <div className="relative w-full shrink-0 flex justify-between items-end overflow-hidden">
                <div className="relative shrink-0 flex flex-col items-start overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[13px] font-medium leading-[20px] text-text-action">
                    طلاب المعسكرات
                  </p>
                  <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-action">المتميزين</p>
                </div>
                <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-action-primary rounded-[10px] overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">
                    20 - 24 ديسمبر
                  </p>
                </div>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start pt-[14px]">
                <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                    المصممة
                  </p>
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                    سارة
                  </p>
                  <div
                    className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-meet rounded-[11px] overflow-hidden"
                    style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
                  >
                    <div
                      className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                      style={{ background: `url(${img('girls-avatars')}) 99.61% 99.85% / 204.08% 207.38% no-repeat` }}
                    />
                  </div>
                </div>
                <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                    المصممة
                  </p>
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                    لمى
                  </p>
                  <div
                    className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-program rounded-[11px] overflow-hidden"
                    style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
                  >
                    <div
                      className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                      style={{ background: `url(${img('girls-avatars')}) 99.61% 0% / 204.08% 207.38% no-repeat` }}
                    />
                  </div>
                </div>
                <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                    المصممة
                  </p>
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                    لينا
                  </p>
                  <div
                    className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-camp rounded-[11px] overflow-hidden"
                    style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
                  >
                    <div
                      className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                      style={{ background: `url(${img('girls-avatars')}) 0% 99.85% / 204.08% 207.38% no-repeat` }}
                    />
                  </div>
                </div>
              </div>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-surface-brand-strong rounded-[20px] overflow-hidden"
              on={[set('nav/events-from', 'guest-personalized'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]}
            >
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
              <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-motif-on-brand rounded-[6px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">لقاء</p>
              </div>
              <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-text-on-action">
                لقاء خريجي الأمن السيبراني
              </p>
              <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
              <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-on-brand-muted">
                الخميس · 7:00 م · المسرح
              </p>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-teal-soft rounded-[20px] overflow-hidden"
              on={[set('nav/events-from', 'guest-personalized'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]}
            >
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-teal-text">معرض</p>
              </div>
              <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-teal-text">
                معرض مشاريع الخريجين
              </p>
              <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
              <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                الأحد · 4:00 م · بهو المقر الرئيسي
              </p>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-blue-soft rounded-[20px] overflow-hidden"
              on={[set('nav/events-from', 'guest-personalized'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]}
            >
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-blue-text">فعالية</p>
              </div>
              <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-blue-text">
                ورشة مفتوحة: مقدمة في النمذجة
              </p>
              <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
              <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                الثلاثاء · 10:00 ص · القاعة 2
              </p>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-rose-soft rounded-[20px] overflow-hidden"
              on={[set('nav/events-from', 'guest-personalized'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]}
            >
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-rose-text">إعلان</p>
              </div>
              <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-rose-text">
                تغيّر مكان ورشة اليوم
              </p>
              <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
              <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                انتقلت الورشة إلى القاعة 5 بدلًا من القاعة 3
              </p>
            </Tap>
          </div>
          <Art name="shape-12" className="relative shrink-0" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['المعارض القادمة', 'عرض الكل']}
              a={[[set('nav/events-from', 'guest-personalized'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
            <Tap
              className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/details-from', 'personal'), set('user/home', 'guest'), go('15b-shared-exhibition-details', 'forward')]}
            >
              <div
                className="relative w-full h-[198px] shrink-0"
                style={{ background: `url(${img('saif-expo')}) center / cover no-repeat` }}
              />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
                  <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['معرض']} />
                  <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['متاح التسجيل']} />
                </div>
                <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">معرض سيف</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  معرض ومسابقة الأمن والابتكار، حضوري في الرياض
                </p>
                <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={['سجّل حضورك']} />
              </div>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/details-from', 'personal'), set('user/home', 'guest'), go('15b-shared-exhibition-details', 'forward')]}
            >
              <div className="relative w-full h-[198px] shrink-0 bg-surface-brand-strong" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
                  <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['هاكاثون']} />
                  <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['قريبًا']} />
                </div>
                <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
                  هاكاثون الذكاء الاصطناعي
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  تحدٍّ لمدة 48 ساعة لبناء حلول بالذكاء الاصطناعي
                </p>
                <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={['ذكّرني عند فتح التسجيل']} />
              </div>
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['تبدأ قريبًا', 'عرض الكل']}
              a={[[set('nav/guest-home', 'personalized'), set('user/home', 'guest'), go('10-visitor-activities-all', 'forward')]]}
            />
            <Tap
              className="relative w-full shrink-0 flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('user/home', 'guest'), set('nav/details-from', 'personal'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">لقاء</p>
                </div>
                <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                  <div className="relative flex-1 min-w-0 flex flex-col items-start">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                      لقاء وكلاء الذكاء الاصطناعي: الجيل التنفيذي الجديد
                    </p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">AI Agents</p>
                  </div>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  يوم واحد، حضوري في الرياض
                </p>
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                  <Art name="users-16" className="relative text-icon-default" />
                  <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
                </div>
                <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                  <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    الأربعاء 6 يناير، 7:00 م
                  </p>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
              </div>
              <Favorite
                v="off"
                className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
                a={[[set('nav/login-from', 'personal-home'), set('user/home', 'guest'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
              />
            </Tap>
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          {
            label: 'اكتشف',
            icon: 'compass',
            on: [set('nav/guest-home', 'personalized'), set('user/home', 'guest'), go('10-visitor-activities-all', 'none')],
          },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'guest'), go('09d-guest-journeys', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'guest'), go('09e-guest-profile', 'none')] },
        ]}
      />
    </Screen>
  );
}
