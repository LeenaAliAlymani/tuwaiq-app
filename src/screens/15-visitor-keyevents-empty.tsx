/** 15-Visitor-KeyEvents-Empty — Figma 192:6933 */
import { Art, Screen, StatusBarSpace, TabBar } from '../ui';
import { go, ref, when, eq, neq, and } from '../lib/actions';
import { ArtEvents, Button, TopBar } from '../design-system/components';

export default function Screen15VisitorKeyeventsEmpty() {
  return (
    <Screen name="15-visitor-keyevents-empty" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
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
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtEvents v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">لا أحداث قادمة</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              نضيف الأحداث هنا أول ما تُعلن. تابع الأنشطة المتاحة الآن.
            </p>
          </div>
        </div>
        <Button v="primary-default-full-2" className="relative w-[310px] min-h-[48px] shrink-0" t={['استكشاف الأنشطة']} />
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
