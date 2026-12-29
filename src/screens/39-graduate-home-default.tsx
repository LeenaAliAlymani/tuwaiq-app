/** 39-Graduate-Home-Default — Figma 168:2679 */
import { Art, Screen, TabBar } from '../ui';
import { go, open, set, change } from '../lib/actions';
import { AssistantButton, Button, HomeHeader, ListRow, SectionHeader } from '../design-system/components';
import { cyberFull } from '../data/activities';
import { ActivityCard } from '../ui/ActivityCard';
import { ExpoRail } from '../ui/ExpoRail';
import { EventsRail } from '../ui/WeekEvents';

export default function Screen39GraduateHomeDefault() {
  return (
    <Screen name="39-graduate-home-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <HomeHeader
        v="user"
        className="relative w-full shrink-0 bleed-bar"
        t={[
          '39-graduate-home-default/I1021:50801;189:10213;626:2451',
          '39-graduate-home-default/I1021:50801;189:10213;626:2453',
          '39-graduate-home-default/I1021:50801;189:10213;626:2455',
          '39-graduate-home-default/I1021:50801;189:10213;626:2457',
          'مرحبًا ريم',
          'خريجة معسكر الحوسبة السحابية',
          '39-graduate-home-default/I1021:50801;278:1385',
        ]}
        a={[
          [set('nav/single-from', 'graduate'), set('user/name', 'ريم خالد'), open('sheet-44d-shared-accountswitcher-single', 'sheet')],
          [set('nav/single-from', 'graduate'), set('user/name', 'ريم خالد'), open('sheet-44d-shared-accountswitcher-single', 'sheet')],
          [
            set('nav/notifications-from', 'graduate'),
            set('user/home', 'graduate'),
            change('bell', 'State=Read'),
            go('61-shared-notifications-default', 'none'),
          ],
          [
            set('nav/notifications-from', 'graduate'),
            set('user/home', 'graduate'),
            change('bell', 'State=Read'),
            go('61-shared-notifications-default', 'none'),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[28px] items-start pt-[16px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['شهادتي']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute left-[54px] w-[22px] top-[86px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[88px] w-[18px] top-[108px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[68px] w-[26px] top-[124px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">شهادتك جاهزة</p>
            <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
              معسكر الحوسبة السحابية، 29 أكتوبر 2026
            </p>
            <Button
              v="inverse-default-full-2"
              className="relative min-h-[48px] shrink-0"
              t={['عرض الشهادة']}
              a={[
                [set('nav/certificate-from', 'graduate'), set('user/home', 'graduate'), go('41-graduate-certificate-details', 'forward')],
              ]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['أهم أحداث الأسبوع', 'عرض الكل']}
              a={[[set('nav/events-from', 'graduate'), set('user/home', 'graduate'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <EventsRail
            onFeatured={[set('nav/events-from', 'graduate'), set('user/home', 'graduate'), go('23e-trainee-featuredofweek', 'forward')]}
            onEvent={[set('nav/events-from', 'graduate'), set('user/home', 'graduate'), go('15-shared-keyevents-list', 'forward')]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['المعارض القادمة', 'عرض الكل']}
              a={[[set('nav/events-from', 'graduate'), set('user/home', 'graduate'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <ExpoRail
            on={[
              set('user/name', 'ريم خالد'),
              set('nav/details-from', 'home'),
              set('user/home', 'graduate'),
              go('15b-shared-exhibition-details', 'forward'),
            ]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <ListRow
              v="chevron-8"
              className="relative w-full shrink-0"
              t={['ملف المشاريع', '4 مشاريع جاهزة للمشاركة']}
              a={[[set('user/home', 'graduate'), go('42-graduate-portfolio-default', 'forward')]]}
            />
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <ListRow
              v="chevron-9"
              className="relative w-full shrink-0"
              t={['شاراتي', 'التأسيسي والممارس']}
              a={[[set('nav/badges-from', 'graduate'), set('user/home', 'graduate'), go('33-trainee-badgeladder-default', 'forward')]]}
            />
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <ListRow
              v="chevron-9"
              className="relative w-full shrink-0"
              t={['الإرشاد المهني', 'احجز جلسة مع مرشد']}
              a={[[go('34-trainee-careerguidance-booking', 'forward')]]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['خطوتك التالية', 'عرض الكل']}
              a={[[set('user/home', 'graduate'), go('10-visitor-activities-all', 'forward')]]}
            />
            <ActivityCard
              id="39-graduate-home-default/soon"
              item={cyberFull}
              className="w-full"
              on={[set('user/home', 'graduate'), set('nav/details-from', 'home'), go('13-visitor-activitydetails-open', 'forward')]}
            />
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'graduate'), go('70-graduate-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'graduate'), go('10-visitor-activities-all', 'none')] },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'graduate'), go('63b-shared-journeys-default', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'graduate'), go('63-shared-profile-roleswitcher', 'none')] },
        ]}
      />
    </Screen>
  );
}
