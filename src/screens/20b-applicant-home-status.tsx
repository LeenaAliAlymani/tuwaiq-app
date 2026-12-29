/** 20b-Applicant-Home-Status — Figma 165:1852 */
import { findActivity } from '../data/catalog';
import { expos, findExpo } from '../data/expos';
import { useFavorites, useRegistered } from '../app/activity';
import { examOf } from '../data/catalog';
import { say } from '../app/people';
import { Art, Screen, TabBar } from '../ui';
import { go, open, set, change } from '../lib/actions';
import { AssistantButton, Button, HomeHeader, SectionHeader, StatusTag } from '../design-system/components';
import { cardOf, expoCard, suggestedForApplicant } from '../data/activities';
import { ActivityRail, ActivityCard } from '../ui/ActivityCard';
import { ExpoRail } from '../ui/ExpoRail';
import { EventsRail } from '../ui/WeekEvents';

export default function Screen20bApplicantHomeStatus() {
  const a = useRegistered();
  const liked = useFavorites()[0];
  return (
    <Screen name="20b-applicant-home-status" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <HomeHeader
        v="user"
        className="relative w-full shrink-0 bleed-bar"
        t={[
          '20b-applicant-home-status/I1021:50688;189:10213;626:2451',
          '20b-applicant-home-status/I1021:50688;189:10213;626:2453',
          '20b-applicant-home-status/I1021:50688;189:10213;626:2455',
          '20b-applicant-home-status/I1021:50688;189:10213;626:2457',
          say('مرحبًا ديما'),
          'الأحد 20 ديسمبر',
          '20b-applicant-home-status/I1021:50688;278:1385',
        ]}
        a={[
          [set('nav/single-from', 'applicant'), set('user/name', 'ديما الحربي'), open('sheet-44d-shared-accountswitcher-single', 'sheet')],
          [set('nav/single-from', 'applicant'), set('user/name', 'ديما الحربي'), open('sheet-44d-shared-accountswitcher-single', 'sheet')],
          [
            set('nav/notifications-from', 'applicant'),
            set('user/home', 'applicant'),
            change('bell', 'State=Read'),
            go('61-shared-notifications-default', 'none'),
          ],
          [
            set('nav/notifications-from', 'applicant'),
            set('user/home', 'applicant'),
            change('bell', 'State=Read'),
            go('61-shared-notifications-default', 'none'),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[28px] items-start pt-[16px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['طلبي الحالي']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute left-[54px] w-[22px] top-[138px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[88px] w-[18px] top-[160px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[68px] w-[26px] top-[176px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
              <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">حالة تسجيلك</p>
              <StatusTag v="on-brand" className="relative shrink-0 h-[24px]" t={['مرشّح']} />
            </div>
            <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">{a.title}</p>
            <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center">
              <div className="relative w-[70px] shrink-0 h-[4px] bg-action-primary rounded-full" />
              <div className="relative w-[70px] shrink-0 h-[4px] bg-action-primary rounded-full" />
              <div className="relative w-[70px] shrink-0 h-[4px] bg-surface-sheet rounded-full" />
              <div className="relative w-[70px] shrink-0 h-[4px] bg-surface-sheet rounded-full" />
            </div>
            <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
              اختبار القبول {examOf(a).date}، 7:00 م
            </p>
            <Button
              v="inverse-default-full"
              className="relative min-h-[48px] shrink-0"
              t={['متابعة الطلب']}
              a={[[set('user/home', 'applicant'), go('20-applicant-tracker-nominated', 'forward')]]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['معسكرات وبرامج قد تهمك', 'عرض الكل']}
              a={[[set('user/home', 'applicant'), go('10-visitor-activities-all', 'forward')]]}
            />
          </div>
          <ActivityRail
            items={suggestedForApplicant}
            on={[set('user/home', 'applicant'), set('nav/details-from', 'home'), go('13-visitor-activitydetails-open', 'forward')]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['أهم أحداث الأسبوع', 'عرض الكل']}
              a={[[set('nav/events-from', 'applicant'), set('user/home', 'applicant'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <EventsRail
            onFeatured={[set('nav/events-from', 'applicant'), set('user/home', 'applicant'), go('23e-trainee-featuredofweek', 'forward')]}
            onEvent={[set('nav/events-from', 'applicant'), set('user/home', 'applicant'), go('15-shared-keyevents-list', 'forward')]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['المعارض القادمة', 'عرض الكل']}
              a={[[set('nav/events-from', 'applicant'), set('user/home', 'applicant'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <ExpoRail
            on={[
              set('user/name', 'ديما الحربي'),
              set('nav/details-from', 'home'),
              set('user/home', 'applicant'),
              go('15b-shared-exhibition-details', 'forward'),
            ]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['المفضلة', 'عرض الكل']}
              a={[[set('nav/favorites-from', 'applicant'), set('user/home', 'applicant'), go('14-visitor-favorites-default', 'forward')]]}
            />
            {liked ? (
              <ActivityCard
                item={expos.some((e) => e.id === liked) ? expoCard(findExpo(liked)) : cardOf(findActivity(liked))}
                className="w-full"
                on={[set('nav/details-from', 'home'), go('13-visitor-activitydetails-open', 'forward')]}
              />
            ) : (
              <p className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                اضغط القلب على أي نشاط ويطلع لك هنا.
              </p>
            )}
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'applicant'), go('70-applicant-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'applicant'), go('10-visitor-activities-all', 'none')] },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'applicant'), go('63b-shared-journeys-default', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'applicant'), go('63-shared-profile-roleswitcher', 'none')] },
        ]}
      />
    </Screen>
  );
}
