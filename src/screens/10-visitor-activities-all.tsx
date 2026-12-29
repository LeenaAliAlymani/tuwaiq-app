/** 10-Visitor-Activities-All — Figma 164:949 */
import { kindChips, matches, saveFilters, sortOptions, toggled, useFilters } from '../app/discover';
import { cardOf } from '../data/activities';
import { setVar, useVar } from '../lib/store';
import { ActivityCard } from '../ui/ActivityCard';
import { ActiveFilters, NothingFound } from '../ui/Results';
import { ChipRail } from '../ui/Chips';
import { cx } from '../lib/cx';
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, open, set, when, ref, eq, neq, and } from '../lib/actions';
import {
  AssistantButton,
  FieldApps,
  FieldCloud,
  FieldCyber,
  FieldData,
  FieldExecutive,
  FieldMechatronics,
  FieldNetwork,
  FieldSoftware,
  Search,
} from '../design-system/components';
import { openAssistant } from '../data/assistant';

const fields = [
  [FieldApps, 'تطوير البرمجيات والتطبيقات'],
  [FieldCloud, 'الحوسبة السحابية'],
  [FieldData, 'علم البيانات والذكاء الاصطناعي'],
  [FieldSoftware, 'هندسة البرمجيات'],
  [FieldMechatronics, 'هندسة الميكاترونكس'],
  [FieldCyber, 'الأمن السيبراني'],
  [FieldNetwork, 'أنظمة الشبكات'],
  [FieldExecutive, 'البرامج التنفيذية'],
] as const;

export default function Screen10VisitorActivitiesAll() {
  const filters = useFilters();
  const kind = String(useVar('discover/kind'));
  const sort = String(useVar('discover/sort'));
  const items = matches(filters, kind, sort);
  return (
    <Screen name="10-visitor-activities-all" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">ماذا ستتعلم اليوم؟</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <Search
            v="default"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['ابحث عن معسكر أو برنامج']}
            a={[[set('nav/search-from', 'discover'), go('10c-shared-search-default', 'fade')]]}
          />
          <Tap
            className="relative w-[48px] shrink-0 h-[48px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[set('nav/filter-from', 'discover'), open('sheet-11-visitor-filter-sheet', 'sheet')]}
            label="تصفية"
          >
            <Art name="filter" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="bleed-rail flex gap-[10px] items-start">
          {fields.map(([Icon, name]) => {
            const on = filters.field.includes(name);
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                onClick={() => saveFilters(toggled(filters, 'field', name))}
                className={cx(
                  'tap relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] rounded-[20px] outline-solid overflow-hidden',
                  on
                    ? 'bg-surface-brand-soft outline-[2px] -outline-offset-[2px] outline-action-primary'
                    : 'bg-surface-sheet outline-[1px] -outline-offset-[1px] outline-border-default',
                )}
              >
                <Icon v="default" className="relative w-[46px] h-[46px] shrink-0" />
                <span className="w-full text-center text-[12px] font-medium leading-[16px] text-text-primary">{name}</span>
              </button>
            );
          })}
        </div>
        <ChipRail options={kindChips} value={kind} onPick={(v) => setVar('discover/kind', v)} />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
          <Art name="info" className="relative text-icon-default" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
            المعسكر من شهر إلى 9 أشهر، والبرنامج من أسبوع إلى 3 أسابيع.
          </p>
        </div>
        <ActiveFilters />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأنشطة المتاحة</p>
          <label className="tap relative shrink-0 min-h-[44px] flex gap-[8px] items-center">
            <span className="whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{sort}</span>
            <Art name="chevron-down-20" className="relative text-icon-default" />
            <select
              aria-label="ترتيب الأنشطة"
              value={sort}
              onChange={(e) => setVar('discover/sort', e.target.value)}
              className="absolute inset-0 size-full opacity-0 text-[16px]"
            >
              {sortOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        {items.map((c) => (
          <ActivityCard
            key={c.id}
            item={cardOf(c)}
            className="w-full card-cell"
            on={[set('nav/details-from', 'activities'), go('13-visitor-activitydetails-open', 'forward')]}
            onFavorite={[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]}
          />
        ))}
        {!items.length && <NothingFound />}
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'discover'), ...openAssistant()]]}
      />
      <TabBar
        active={1}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([and(eq(ref('user/home'), 'guest'), eq(ref('nav/guest-home'), 'guest')), [go('09-guest-home', 'fade')]], [true, []]),
              when(
                [
                  and(eq(ref('user/home'), 'guest'), eq(ref('nav/guest-home'), 'personalized')),
                  [go('09c-visitor-home-personalized', 'fade')],
                ],
                [true, []],
              ),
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
          { label: 'اكتشف', icon: 'compass', on: [] },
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
