/** 15-Visitor-KeyEvents-Empty — Figma 192:6933 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, when, ref, eq } from '../lib/actions';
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
            when([eq(ref('nav/events-from'), 'new'), [go('23n-newuser-home-firstday', 'back')]], [true, []]),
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
        <Button
          v="primary-default-full"
          className="relative w-[310px] min-h-[48px] shrink-0"
          t={['استكشاف الأنشطة']}
          a={[[go('10-visitor-activities-all', 'fade')]]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
