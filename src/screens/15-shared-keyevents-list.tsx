/** 15-Shared-KeyEvents-List — Figma 164:1824 */
import { useState } from 'react';
import type { EventKind } from '../ui/WeekEvents';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, set, when, ref, eq } from '../lib/actions';
import { FilterChip, SectionHeader, TopBar } from '../design-system/components';
import { FeaturedCard, EventCard, weekEvents } from '../ui/WeekEvents';

const filters: { id: EventKind | 'all'; name: string }[] = [
  { id: 'all', name: 'الكل' },
  { id: 'featured', name: 'المتميزون' },
  { id: 'meet', name: 'لقاءات' },
  { id: 'expo', name: 'معارض' },
  { id: 'event', name: 'فعاليات' },
  { id: 'news', name: 'إعلانات' },
];

export default function Screen15SharedKeyeventsList() {
  const [filter, setFilter] = useState<EventKind | 'all'>('all');
  const shows = (kind: EventKind) => filter === 'all' || filter === kind;
  return (
    <Screen name="15-shared-keyevents-list" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['أهم أحداث الأسبوع']}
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
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] items-start -mx-[20px] px-[20px] box-content overflow-x-auto scrollbar-none">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className="tap shrink-0">
              <FilterChip v={filter === f.id ? 'selected' : 'default'} className="relative min-h-[44px]" t={[f.name]} />
            </button>
          ))}
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start">
          <p className="w-full text-right text-[16px] font-semibold leading-[24px] text-text-primary">هذا الأسبوع</p>
          {shows('featured') && <FeaturedCard className="w-full pb-[20px]" on={[go('23e-trainee-featuredofweek', 'forward')]} />}
          {weekEvents
            .filter((e) => shows(e.kind))
            .map((e) => (
              <EventCard key={e.kind} item={e} className="w-full" />
            ))}
        </div>
        {['all', 'event', 'meet', 'expo'].includes(filter) && (
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['أحداث قادمة']} />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end rounded-[16px] overflow-hidden">
              {shows('event') && (
                <Tap
                  className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[6px] pb-[6px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[
                    set('nav/details-from', 'events'),
                    set('activity/current', 'value'),
                    go('13-visitor-activitydetails-open', 'forward'),
                  ]}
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
              )}
              {shows('meet') && (
                <Tap
                  className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[6px] pb-[6px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[
                    set('nav/details-from', 'events'),
                    set('activity/current', 'agents'),
                    go('13-visitor-activitydetails-open', 'forward'),
                  ]}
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
              )}
              {shows('expo') && (
                <Tap
                  className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[6px] pb-[6px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[set('nav/details-from', 'events'), set('expo/current', 'saif'), go('15b-shared-exhibition-details', 'forward')]}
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
              )}
            </div>
          </div>
        )}
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
