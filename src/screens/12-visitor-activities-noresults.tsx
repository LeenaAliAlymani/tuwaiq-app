/** 12-Visitor-Activities-NoResults — Figma 164:1186 */
import { cardOf } from '../data/activities';
import { findActivity } from '../data/catalog';
import { setField } from '../lib/store';
import { ActivityCard } from '../ui/ActivityCard';
import { ActiveFilters, NothingFound } from '../ui/Results';
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, open, ref, set, when, eq, neq, and } from '../lib/actions';
import { SectionHeader } from '../design-system/components';

export default function Screen12VisitorActivitiesNoresults() {
  return (
    <Screen name="12-visitor-activities-noresults" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">الأنشطة</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <Tap
            className="relative flex-1 min-w-0 min-h-[48px] flex gap-[8px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
            style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
            on={[go('10c-shared-search-default', 'fade')]}
          >
            <Art name="search" className="relative text-icon-default" />
            <p className="flex-1 min-w-0 text-right truncate text-[16px] font-normal leading-[24px] text-text-primary">
              تحليل البيانات البحرية
            </p>
            <Art name="x-20" className="relative text-icon-default" />
          </Tap>
          <Art name="filter-48" className="relative" />
        </div>
        <ActiveFilters />
        <NothingFound clear={() => setField('search|activity', '')} />
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['قريب من بحثك']} />
          <ActivityCard
            item={cardOf(findActivity('ai'))}
            className="w-full"
            on={[set('nav/details-from', 'no-results'), go('13-visitor-activitydetails-open', 'forward')]}
            onFavorite={[set('nav/login-from', 'no-results'), open('sheet-09f-guest-loginrequired', 'sheet')]}
          />
        </div>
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
              when([eq(ref('user/home'), 'new'), [go('23n-newuser-home-firstday', 'fade')]], [true, []]),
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
