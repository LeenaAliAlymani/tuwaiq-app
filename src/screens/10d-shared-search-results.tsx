/** 10d-Shared-Search-Results — Figma 619:28557 */
import { Art, Screen, StatusBarSpace, Swap, Tap, ClearField, TextField } from '../ui';
import { go, set, change } from '../lib/actions';
import { FieldData, FieldApps, StatusTag, TopBar } from '../design-system/components';

const results = [
  { Cover: FieldData, v: 'default', kind: 'معسكر', title: 'معسكر هندسة الذكاء الاصطناعي', meta: '21 أسبوعًا، يبدأ الأحد 14 مارس' },
  {
    Cover: FieldApps,
    v: 'default',
    kind: 'معسكر',
    title: 'معسكر استخدام الذكاء الاصطناعي في تطوير تطبيقات الويب',
    meta: '14 أسبوعًا، يبدأ الأحد 14 فبراير',
  },
  {
    Cover: FieldData,
    v: 'default',
    kind: 'لقاء',
    title: 'لقاء وكلاء الذكاء الاصطناعي: الجيل التنفيذي الجديد',
    meta: 'يوم واحد، الأربعاء 6 يناير',
  },
] as const;

export default function Screen10dSharedSearchResults() {
  return (
    <Screen name="10d-shared-search-results" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['البحث']} a={[[go('10c-shared-search-default', 'back')]]} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
          style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
        >
          <Art name="search" className="relative text-icon-default" />
          <TextField
            id={'search|activity'}
            value={'الذكاء الاصطناعي'}
            label={'بحث'}
            search
            className="text-right text-[16px] font-normal leading-[24px]"
          />
          <ClearField id="search|activity" className="relative text-icon-default" icon="x-20" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
          <Swap
            id={'10d-shared-search-results/619:28654'}
            set="filter-chip"
            init="State=Selected"
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Default')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
              on={[change('filter-chip', 'State=Default')]}
            >
              <Art name="check-2" className="relative text-text-on-action" />
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">الكل</p>
            </Tap>
          </Swap>
          <Swap
            id={'10d-shared-search-results/619:28652'}
            set="filter-chip"
            init="State=Default"
            t={{ label: 'معسكر' }}
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Selected')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">معسكر</p>
            </Tap>
          </Swap>
          <Swap
            id={'10d-shared-search-results/619:28650'}
            set="filter-chip"
            init="State=Default"
            t={{ label: 'برنامج' }}
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Selected')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">برنامج</p>
            </Tap>
          </Swap>
          <Swap
            id={'10d-shared-search-results/619:28648'}
            set="filter-chip"
            init="State=Default"
            t={{ label: 'فعالية' }}
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Selected')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">فعالية</p>
            </Tap>
          </Swap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">3 نتائج</p>
          {results.map((r) => (
            <Tap
              key={r.title}
              className="relative w-full min-h-[110px] shrink-0 flex gap-[12px] items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/details-from', 'search'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <r.Cover v={r.v} className="relative w-[84px] shrink-0 h-[84px]" />
              <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
                <StatusTag v="brand" className="relative h-[24px] shrink-0" t={[r.kind]} />
                <p className="w-full truncate text-right text-[16px] font-semibold leading-[24px] text-text-primary">{r.title}</p>
                <p className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">{r.meta}</p>
              </div>
            </Tap>
          ))}
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
