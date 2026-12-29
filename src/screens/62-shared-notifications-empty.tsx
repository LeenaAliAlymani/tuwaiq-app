/** 62-Shared-Notifications-Empty — Figma 171:3874 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { ArtChat, Button, TopBar } from '../design-system/components';

export default function Screen62SharedNotificationsEmpty() {
  return (
    <Screen name="62-shared-notifications-empty" minHeight={562} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="icon-2"
        className="relative w-full min-h-[56px] shrink-0"
        t={['الإشعارات']}
        a={[
          [
            when([eq(ref('nav/notifications-from'), 'applicant'), [go('20b-applicant-home-status', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'new'), [go('23n-newuser-home-firstday', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'trainee-camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'trainee-empty'), [go('23-trainee-home-empty', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'graduate'), [go('39-graduate-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'parent'), [go('44-shared-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'trainer-camp'), [go('50b-trainer-bootcamp-default', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'exec'), [go('59-executive-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/notifications-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
          ],
          [set('nav/settings-from', 'empty'), go('64-shared-settings-default', 'forward')],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[4px] pb-[120px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-center">
          <ArtChat v="default-2" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">لا إشعارات جديدة</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              تظهر هنا حالة تسجيلك وإعلانات معسكرك ومواعيد الأنشطة التي حفظتها.
            </p>
          </div>
        </div>
        <Button
          v="secondary-default-full"
          className="relative w-[310px] min-h-[48px] shrink-0"
          t={['استكشف الأنشطة']}
          a={[[go('10-visitor-activities-all', 'forward')]]}
        />
      </div>
    </Screen>
  );
}
