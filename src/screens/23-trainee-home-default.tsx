/** 23-Trainee-Home-Default — Figma 166:1950 */
import { Art, Screen, TabBar, cx } from '../ui';
import { go, open, set, change } from '../lib/actions';
import { AssistantButton, Button, HomeHeader, SectionHeader } from '../design-system/components';
import { ActivityRail } from '../ui/ActivityCard';
import { ExpoRail } from '../ui/ExpoRail';
import { EventsRail } from '../ui/WeekEvents';
import { StreakCard } from '../ui/StreakCard';
import { relatedToTrainee } from '../data/activities';
import { useStreak } from '../app/streak';

export default function Screen23TraineeHomeDefault() {
  const { done } = useStreak();
  return (
    <Screen name="23-trainee-home-default" size="wide" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <div className="absolute inset-x-0 top-[calc(131px+var(--dt))] bottom-0 flex flex-col items-start overflow-y-auto overscroll-contain scrollbar-none">
        <div className={cx('relative w-full shrink-0 pr-[20px] pl-[20px]', done ? 'pt-[20px]' : 'pt-[4px]')}>
          <StreakCard from="trainee" />
        </div>
        <div
          className={cx('relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]', done ? 'pt-[24px]' : 'pt-[16px]')}
        >
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['مبادراتي الحالية']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute left-[54px] w-[22px] top-[86px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[88px] w-[18px] top-[108px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[68px] w-[26px] top-[124px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">
              معسكر تصميم تجربة المستخدم
            </p>
            <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
              8 نوفمبر – 31 ديسمبر · الأسبوع 6 من 8
            </p>
            <Button
              v="inverse-default-full-2"
              className="relative min-h-[48px] shrink-0"
              t={['صفحة المعسكر']}
              a={[[go('28-trainee-bootcamp-overview', 'fade')]]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[28px] items-end pt-[28px] pb-[24px] overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
              <SectionHeader
                v="on"
                className="relative w-full min-h-[44px] shrink-0"
                t={['أهم أحداث الأسبوع', 'عرض الكل']}
                a={[[set('nav/events-from', 'trainee'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]]}
              />
            </div>
            <EventsRail
              onFeatured={[set('nav/events-from', 'trainee'), set('user/home', 'trainee'), go('23e-trainee-featuredofweek', 'forward')]}
              onEvent={[set('nav/events-from', 'trainee'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]}
            />
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
              <SectionHeader
                v="on"
                className="relative w-full min-h-[44px] shrink-0"
                t={['المعارض القادمة', 'عرض الكل']}
                a={[[set('nav/events-from', 'trainee'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]]}
              />
            </div>
            <ExpoRail
              on={[
                set('user/name', 'شهد العتيبي'),
                set('nav/details-from', 'home'),
                set('user/home', 'trainee'),
                go('15b-shared-exhibition-details', 'forward'),
              ]}
            />
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px]">
              <SectionHeader
                v="on"
                className="relative w-full min-h-[44px] shrink-0"
                t={['معسكرات وبرامج تهمك', 'عرض الكل']}
                a={[[set('user/home', 'trainee'), go('10-visitor-activities-all', 'forward')]]}
              />
            </div>
            <ActivityRail
              id="23-trainee-home-default"
              items={relatedToTrainee}
              on={[set('nav/details-from', 'home'), set('user/home', 'trainee'), go('13-visitor-activitydetails-open', 'forward')]}
            />
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <HomeHeader
        v="user-2"
        className="absolute inset-x-0 top-0 bleed-bar"
        t={[
          '23-trainee-home-default/I1021:50229;189:10213;626:2451',
          '23-trainee-home-default/I1021:50229;189:10213;626:2453',
          '23-trainee-home-default/I1021:50229;189:10213;626:2455',
          '23-trainee-home-default/I1021:50229;189:10213;626:2457',
          'مرحبًا شهد',
          'الأحد 20 ديسمبر',
          '23-trainee-home-default/I1021:50229;278:1385',
        ]}
        a={[
          [set('nav/single-from', 'trainee'), set('user/name', 'شهد العتيبي'), open('sheet-44d-shared-accountswitcher-single', 'sheet')],
          [set('nav/single-from', 'trainee'), set('user/name', 'شهد العتيبي'), open('sheet-44d-shared-accountswitcher-single', 'sheet')],
          [set('nav/qr-from', 'trainee'), set('user/home', 'trainee'), go('24-trainee-barcode-online', 'none')],
          [
            set('nav/notifications-from', 'trainee'),
            set('user/home', 'trainee'),
            change('bell', 'State=Read'),
            go('61-shared-notifications-default', 'none'),
          ],
          [
            set('nav/notifications-from', 'trainee'),
            set('user/home', 'trainee'),
            change('bell', 'State=Read'),
            go('61-shared-notifications-default', 'none'),
          ],
        ]}
      />
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'trainee'), go('70-trainee-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'trainee'), go('10-visitor-activities-all', 'none')] },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'trainee'), go('63b2-trainee-journeys-shahad', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'trainee'), go('63a-trainee-profile-star', 'none')] },
        ]}
      />
    </Screen>
  );
}
