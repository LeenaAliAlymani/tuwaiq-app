/** 10d-Shared-Search-Results — Figma 619:28557 */
import { Art, Screen, ClearField, StatusBarSpace, Swap, Tap, TextField, img } from '../ui';
import { change, go, set } from '../lib/actions';
import { FieldCyber, StatusTag, TopBar } from '../design-system/components';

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
            value={'الأمن السيبراني'}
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
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('nav/details-from', 'search'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <FieldCyber v="default-2" className="relative w-[84px] shrink-0 h-[84px]" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start overflow-hidden">
              <StatusTag v="brand" className="relative h-[24px] shrink-0" t={['برنامج']} />
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                برنامج مقدمة في الأمن السيبراني
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                أسبوعان، يبدأ الأحد 14 مارس
              </p>
            </div>
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('nav/details-from', 'search'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <FieldCyber v="default-2" className="relative w-[84px] shrink-0 h-[84px]" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start overflow-hidden">
              <StatusTag v="brand" className="relative h-[24px] shrink-0" t={['معسكر']} />
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">معسكر الأمن السيبراني</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                14 أسبوعًا، يبدأ الأحد 14 فبراير
              </p>
            </div>
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('nav/details-from', 'search'), go('15b-shared-exhibition-details', 'forward')]}
          >
            <div
              className="relative w-[84px] shrink-0 h-[84px] rounded-[12px]"
              style={{ background: `url(${img('saif-expo')}) center / cover no-repeat` }}
            />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start overflow-hidden">
              <StatusTag v="brand" className="relative h-[24px] shrink-0" t={['فعالية']} />
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">معرض سيف</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                معرض ومسابقة الأمن والابتكار
              </p>
            </div>
          </Tap>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
