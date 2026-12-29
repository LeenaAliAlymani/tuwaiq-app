/** 52c-Trainer-Search-Results — Figma 493:26574 */
import { Art, Screen, StatusBarSpace, Swap, Tap, TextField } from '../ui';
import { change, go } from '../lib/actions';
import { Avatar, StatusTag, TopBar } from '../design-system/components';

export default function Screen52cTrainerSearchResults() {
  return (
    <Screen name="52c-trainer-search-results" minHeight={570} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-9px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['البحث عن متدرب']}
        a={[[go('52b-trainer-search-empty', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 min-h-[48px] flex gap-[8px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <Art name="search" className="relative text-icon-default" />
            <TextField
              id={'search|trainee'}
              value={'10XX XXX 342'}
              label={'بحث'}
              search
              className="text-right text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
          <Swap
            id={'52c-trainer-search-results/493:26623'}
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
            id={'52c-trainer-search-results/493:26621'}
            set="filter-chip"
            init="State=Default"
            t={{ label: 'الغائبون' }}
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Selected')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">الغائبون</p>
            </Tap>
          </Swap>
          <Swap
            id={'52c-trainer-search-results/493:26619'}
            set="filter-chip"
            init="State=Default"
            t={{ label: 'متأخرون في المهام' }}
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Selected')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                متأخرون في المهام
              </p>
            </Tap>
          </Swap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[go('51-trainer-traineerecord-default', 'back')]}
          >
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ش']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">شهد العتيبي</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">غياب 3%، تقدم 80%</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['حاضرة']} />
            <Art name="chevron-left-20" className="relative text-p-icon-default" />
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[go('51-trainer-traineerecord-default', 'forward')]}
          >
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ر']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">ريم خالد</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">غياب 2%، تقدم 58%</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['حاضرة']} />
            <Art name="chevron-left-20" className="relative text-p-icon-default" />
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[go('51-trainer-traineerecord-default', 'forward')]}
          >
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['س']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">سلمان فهد</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">غياب 11%، تقدم 33%</p>
            </div>
            <StatusTag v="error" className="relative shrink-0 h-[24px]" t={['غائب']} />
            <Art name="chevron-left-20" className="relative text-p-icon-default" />
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[go('51-trainer-traineerecord-default', 'forward')]}
          >
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ن']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نواف سعد</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">غياب 6%، تقدم 46%</p>
            </div>
            <StatusTag v="warning" className="relative shrink-0 h-[24px]" t={['متأخر']} />
            <Art name="chevron-left-20" className="relative text-p-icon-default" />
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[go('51-trainer-traineerecord-default', 'forward')]}
          >
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ل']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">لطيفة عمر</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">غياب 9%، تقدم 41%</p>
            </div>
            <StatusTag v="error" className="relative shrink-0 h-[24px]" t={['غائبة']} />
            <Art name="chevron-left-20" className="relative text-p-icon-default" />
          </Tap>
        </div>
      </div>
    </Screen>
  );
}
