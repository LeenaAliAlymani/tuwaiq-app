/** 09d-Guest-Journeys — Figma 730:24847 */
import { useVar } from '../lib/store';
import { Art, Screen, StatusBarSpace, TabBar } from '../ui';
import { go, set, when, ref, eq, neq, and } from '../lib/actions';
import { ArtCamp, AssistantButton, Button } from '../design-system/components';

export default function Screen09dGuestJourneys() {
  const signed = !!useVar('user/signed');
  return (
    <Screen name="09d-guest-journeys" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">مبادراتي</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtCamp v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">
              {signed ? 'ما عندك مبادرات حتى الآن' : 'سجّل دخولك لعرض مبادراتك'}
            </p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              {signed ? 'سجّل في نشاط يناسبك، وتابع حالته من هنا.' : 'تلقى هنا معسكراتك وتسجيلاتك وشهاداتك.'}
            </p>
          </div>
        </div>
        <Button
          v="primary-default-full"
          className="relative w-[310px] min-h-[48px] shrink-0"
          t={[signed ? 'اكتشف الأنشطة' : 'تسجيل الدخول']}
          a={[[signed ? go('10-visitor-activities-all', 'fade') : go('07-login-default', 'forward')]]}
        />
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'guest-journeys'), go('70-guest-assistant-start', 'forward')]]}
      />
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
              when([eq(ref('user/home'), 'new'), [go('23n-newuser-home-firstday', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'guest'), go('10-visitor-activities-all', 'fade')] },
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
