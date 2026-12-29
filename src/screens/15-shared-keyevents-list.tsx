/** 15-Shared-KeyEvents-List — Figma 164:1824 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, ref, set, when, eq, neq, and } from '../lib/actions';
import { SectionHeader, TopBar } from '../design-system/components';

export default function Screen15SharedKeyeventsList() {
  return (
    <Screen name="15-shared-keyevents-list" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['أهم الأحداث']}
        a={[
          [
            when([eq(ref('nav/events-from'), 'guest'), [go('09-guest-home', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'guest-personalized'), [go('09c-visitor-home-personalized', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'applicant'), [go('20b-applicant-home-status', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'trainee-camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'graduate'), [go('39-graduate-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'parent'), [go('44-shared-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'trainer-camp'), [go('50b-trainer-bootcamp-default', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'exec'), [go('59-executive-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'noura'), [go('69a-themes-dependenthome-noura', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'fahad'), [go('69b-themes-dependenthome-fahad', 'back')]], [true, []]),
            when([eq(ref('nav/events-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['الأحد 20 ديسمبر']} />
          <div className="relative w-full shrink-0 flex flex-col items-end pt-[4px] pb-[4px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] overflow-hidden">
              <div className="relative w-[56px] shrink-0 min-h-[44px] flex flex-col justify-center items-center bg-surface-brand-soft rounded-[10px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">10:00</p>
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">ص</p>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  ورشة مفتوحة: مقدمة في النمذجة
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
                  القاعة 2، المقر الرئيسي
                </p>
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default opacity-[0.18]" />
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] overflow-hidden">
              <div className="relative w-[56px] shrink-0 min-h-[44px] flex flex-col justify-center items-center bg-surface-brand-soft rounded-[10px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">1:00</p>
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">م</p>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  جولة تعريفية في الأكاديمية
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
                  بهو الاستقبال
                </p>
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default opacity-[0.18]" />
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] overflow-hidden">
              <div className="relative w-[56px] shrink-0 min-h-[44px] flex flex-col justify-center items-center bg-surface-brand-soft rounded-[10px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">7:00</p>
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">م</p>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  لقاء خريجي الأمن السيبراني
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">المسرح</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['أحداث قادمة']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end rounded-[16px] overflow-hidden">
            <Tap
              className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[6px] pb-[6px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/details-from', 'events'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <div className="relative w-[56px] shrink-0 min-h-[44px] flex flex-col justify-center items-center bg-surface-brand-soft rounded-[10px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">27</p>
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">ديسمبر</p>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  ويبينار التقنية وصناعة القيمة
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
                  الأحد، 7:00 م
                </p>
              </div>
            </Tap>
            <Tap
              className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[6px] pb-[6px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/details-from', 'events'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <div className="relative w-[56px] shrink-0 min-h-[44px] flex flex-col justify-center items-center bg-surface-brand-soft rounded-[10px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">6</p>
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">يناير</p>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  لقاء وكلاء الذكاء الاصطناعي
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
                  الأربعاء، 7:00 م
                </p>
              </div>
            </Tap>
            <Tap
              className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[6px] pb-[6px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/details-from', 'events'), go('15b-shared-exhibition-details', 'forward')]}
            >
              <div className="relative w-[56px] shrink-0 min-h-[44px] flex flex-col justify-center items-center bg-surface-brand-soft rounded-[10px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">24</p>
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">يناير</p>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">معرض سيف</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
                  الأحد، 10:00 ص
                </p>
              </div>
            </Tap>
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={1}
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
