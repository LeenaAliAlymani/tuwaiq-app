/** 10c-Shared-Search-Default — Figma 619:28404 */
import { Art, Screen, ClearField, StatusBarSpace, Swap, Tap, TextField } from '../ui';
import { change, go, ref, when, eq } from '../lib/actions';
import { FieldCloud, FieldCyber, FieldData, FieldSoftware, ListRow, TopBar } from '../design-system/components';

export default function Screen10cSharedSearchDefault() {
  return (
    <Screen name="10c-shared-search-default" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['البحث']}
        a={[
          [
            when([eq(ref('nav/search-from'), 'discover'), [go('10-visitor-activities-all', 'back')]], [true, []]),
            when([eq(ref('nav/search-from'), 'parent'), [go('44-shared-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/search-from'), 'personal'), [go('09c-visitor-home-personalized', 'back')]], [true, []]),
            when([eq(ref('nav/search-from'), 'guest'), [go('09-guest-home', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full h-[0px] shrink-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
          style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
        >
          <Art name="search" className="relative text-icon-default" />
          <TextField
            id={'search|activity'}
            placeholder={'ابحث عن معسكر أو برنامج أو فعالية'}
            label={'بحث'}
            search
            autoFocus
            className="text-right text-[16px] font-normal leading-[24px]"
          />
          <ClearField id="search|activity" className="relative text-icon-default" icon="x-20" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
          <Swap
            id={'10c-shared-search-default/619:28501'}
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
            id={'10c-shared-search-default/619:28499'}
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
            id={'10c-shared-search-default/619:28497'}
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
            id={'10c-shared-search-default/619:28495'}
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
        <div className="relative w-full shrink-0 flex flex-col items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">بحثت عنه قبل</p>
          <ListRow
            v="chevron"
            className="relative w-full shrink-0"
            t={['الأمن السيبراني']}
            a={[[go('10d-shared-search-results', 'fade')]]}
          />
          <ListRow
            v="chevron"
            className="relative w-full shrink-0"
            t={['تحليل البيانات']}
            a={[[go('10d-shared-search-results', 'fade')]]}
          />
          <ListRow v="chevron" className="relative w-full shrink-0" t={['معرض سيف']} a={[[go('10d-shared-search-results', 'fade')]]} />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تصفّح حسب المجال</p>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Tap
              className="relative flex-1 min-w-0 flex flex-col items-end pt-[12px] pb-[4px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[go('10d-shared-search-results', 'fade')]}
            >
              <FieldCyber v="default" className="relative w-full h-[64px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col items-end pt-[10px] pb-[10px] pr-[12px] pl-[12px] overflow-hidden">
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الأمن السيبراني</p>
              </div>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 flex flex-col items-end pt-[12px] pb-[4px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[go('10d-shared-search-results', 'fade')]}
            >
              <FieldCloud v="default" className="relative w-full h-[64px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col items-end pt-[10px] pb-[10px] pr-[12px] pl-[12px] overflow-hidden">
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الحوسبة السحابية</p>
              </div>
            </Tap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Tap
              className="relative flex-1 min-w-0 flex flex-col items-end pt-[12px] pb-[4px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[go('10d-shared-search-results', 'fade')]}
            >
              <FieldData v="default" className="relative w-full h-[64px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col items-end pt-[10px] pb-[10px] pr-[12px] pl-[12px] overflow-hidden">
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الذكاء الاصطناعي</p>
              </div>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 flex flex-col items-end pt-[12px] pb-[4px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[go('10d-shared-search-results', 'fade')]}
            >
              <FieldSoftware v="default" className="relative w-full h-[64px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col items-end pt-[10px] pb-[10px] pr-[12px] pl-[12px] overflow-hidden">
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">هندسة البرمجيات</p>
              </div>
            </Tap>
          </div>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
