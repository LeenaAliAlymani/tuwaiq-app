/** 09-Guest-Home — Figma 164:779 */
import { Art, Screen, TabBar, Tap } from '../ui';
import { go, open, set } from '../lib/actions';
import { AssistantButton, Button, HomeHeader, Search, SectionHeader } from '../design-system/components';
import { agentsFull, suggested } from '../data/activities';
import { ActivityRail, ActivityCard } from '../ui/ActivityCard';
import { ExpoRail } from '../ui/ExpoRail';
import { EventsRail } from '../ui/WeekEvents';

export default function Screen09GuestHome() {
  return (
    <Screen name="09-guest-home" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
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
              a={[[set('nav/search-from', 'guest'), set('user/home', 'guest'), go('10c-shared-search-default', 'fade')]]}
            />
            <Tap
              className="relative w-[48px] shrink-0 h-[48px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('nav/guest-home', 'guest'), set('nav/filter-from', 'guest'), open('sheet-11-visitor-filter-sheet', 'sheet')]}
              label="تصفية"
            >
              <Art name="filter" className="relative text-icon-default" />
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['ابدأ من هنا']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute left-[54px] w-[22px] top-[82px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[88px] w-[18px] top-[104px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[68px] w-[26px] top-[120px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">اختر اهتماماتك</p>
            <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
              نرشّح لك الأنشطة حسب مجالك ومستواك.
            </p>
            <Button
              v="inverse-default-full"
              className="relative w-[150px] min-h-[44px] shrink-0"
              t={['ابدأ الآن']}
              a={[[set('nav/interests-from', 'guest'), set('user/home', 'guest'), go('05-firstlaunch-interests-selected', 'fade')]]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['معسكرات وبرامج قد تهمك', 'عرض الكل']}
              a={[[set('nav/guest-home', 'guest'), set('user/home', 'guest'), go('10-visitor-activities-all', 'forward')]]}
            />
          </div>
          <ActivityRail
            id="09-guest-home"
            items={suggested}
            on={[set('nav/details-from', 'home'), set('user/home', 'guest'), go('13-visitor-activitydetails-open', 'forward')]}
            onFavorite={[set('nav/login-from', 'guest-home'), set('user/home', 'guest'), open('sheet-09f-guest-loginrequired', 'sheet')]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['أهم أحداث الأسبوع', 'عرض الكل']}
              a={[[set('nav/events-from', 'guest'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <EventsRail
            onFeatured={[set('nav/events-from', 'guest'), set('user/home', 'guest'), go('23e-trainee-featuredofweek', 'forward')]}
            onEvent={[set('nav/events-from', 'guest'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['المعارض القادمة', 'عرض الكل']}
              a={[[set('nav/events-from', 'guest'), set('user/home', 'guest'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <ExpoRail on={[set('nav/details-from', 'home'), set('user/home', 'guest'), go('15b-shared-exhibition-details', 'forward')]} />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['تبدأ قريبًا', 'عرض الكل']}
              a={[[set('nav/guest-home', 'guest'), set('user/home', 'guest'), go('10-visitor-activities-all', 'forward')]]}
            />
            <ActivityCard
              id="09-guest-home/soon"
              item={agentsFull}
              className="w-full"
              on={[set('user/home', 'guest'), set('nav/details-from', 'home'), go('13-visitor-activitydetails-open', 'forward')]}
              onFavorite={[set('nav/login-from', 'guest-home'), set('user/home', 'guest'), open('sheet-09f-guest-loginrequired', 'sheet')]}
            />
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'guest'), go('70-guest-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          {
            label: 'اكتشف',
            icon: 'compass',
            on: [set('nav/guest-home', 'guest'), set('user/home', 'guest'), go('10-visitor-activities-all', 'none')],
          },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'guest'), go('09d-guest-journeys', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'guest'), go('09e-guest-profile', 'none')] },
        ]}
      />
    </Screen>
  );
}
