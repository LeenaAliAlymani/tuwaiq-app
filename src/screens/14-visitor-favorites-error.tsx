/** 14-Visitor-Favorites-Error — Figma 192:6435 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, ref, when, eq, neq, and } from '../lib/actions';
import { ArtLoadError, Button } from '../design-system/components';

export default function Screen14VisitorFavoritesError() {
  return (
    <Screen name="14-visitor-favorites-error" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center overflow-hidden"
            on={[
              when([eq(ref('nav/favorites-from'), 'applicant'), [go('20b-applicant-home-status', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'trainee'), [go('63a-trainee-profile-star', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
            ]}
            label="رجوع"
          >
            <Art name="chevron-right-24" className="relative text-text-primary" />
          </Tap>
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">المفضلة</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtLoadError v="default-2" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">تعذّر تحميل المفضلة</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              أنشطتك المحفوظة لم تُحذف. حاول مرة أخرى.
            </p>
          </div>
        </div>
        <Button
          v="primary-default-full"
          className="relative w-[310px] min-h-[48px] shrink-0"
          t={['إعادة المحاولة']}
          a={[[go('14-visitor-favorites-default', 'fade')]]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={3}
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
