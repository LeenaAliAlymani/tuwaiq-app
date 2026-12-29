/** 10-Visitor-Activities-All — Figma 164:949 */
import { Art, Screen, StatusBarSpace, Show, Swap, TabBar, Tap } from '../ui';
import { go, open, set, when, ref, eq, neq, and, add, sub } from '../lib/actions';
import {
  AssistantButton,
  CoverAi,
  CoverCloud,
  CoverCyber,
  Favorite,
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

export default function Screen10VisitorActivitiesAll() {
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
        <div className="relative w-[373px] wide-row shrink-0 flex gap-[10px] items-start pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldApps v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">
              تطوير البرمجيات والتطبيقات
            </p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldCloud v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">الحوسبة السحابية</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldData v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">
              علم البيانات والذكاء الاصطناعي
            </p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldSoftware v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">هندسة البرمجيات</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldMechatronics v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">هندسة الميكاترونكس</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldCyber v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">الأمن السيبراني</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldNetwork v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">أنظمة الشبكات</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldExecutive v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">البرامج التنفيذية</p>
          </div>
        </div>
        <div className="relative w-[373px] wide-row shrink-0 flex gap-[8px] items-center overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
          <Swap
            id={'10-visitor-activities-all/164:832'}
            set="filter-chip"
            init="State=Selected"
            bind={{ State: 'filter/chip-all' }}
            className="relative shrink-0 min-h-[44px]"
            on={[
              set('filter/chip-all', 'Selected'),
              set('filter/chip-camp', 'Default'),
              set('filter/chip-prog', 'Default'),
              set('filter/chip-meet', 'Default'),
              set('filter/chip-web', 'Default'),
              set('filter/show-camp', true),
              set('filter/show-prog', true),
              set('filter/show-meet', true),
              set('filter/show-web', true),
              set('filter/count', 0),
            ]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
              on={[
                set('filter/chip-all', 'Selected'),
                set('filter/chip-camp', 'Default'),
                set('filter/chip-prog', 'Default'),
                set('filter/chip-meet', 'Default'),
                set('filter/chip-web', 'Default'),
                set('filter/show-camp', true),
                set('filter/show-prog', true),
                set('filter/show-meet', true),
                set('filter/show-web', true),
                set('filter/count', 0),
              ]}
            >
              <Art name="check-2" className="relative text-text-on-action" />
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">الكل</p>
            </Tap>
          </Swap>
          <Swap
            id={'10-visitor-activities-all/164:836'}
            set="filter-chip"
            init="State=Default"
            bind={{ State: 'filter/chip-camp' }}
            t={{ label: 'معسكر' }}
            className="relative shrink-0 min-h-[44px]"
            on={[
              when(
                [
                  eq(ref('filter/chip-all'), 'Selected'),
                  [
                    set('filter/chip-all', 'Default'),
                    set('filter/show-camp', false),
                    set('filter/show-prog', false),
                    set('filter/show-meet', false),
                    set('filter/show-web', false),
                    set('filter/count', 0),
                  ],
                ],
                [true, [set('proto/scratch', '-')]],
              ),
              when(
                [
                  eq(ref('filter/chip-camp'), 'Selected'),
                  [set('filter/chip-camp', 'Default'), set('filter/show-camp', false), set('filter/count', sub(ref('filter/count'), 1))],
                ],
                [
                  true,
                  [set('filter/chip-camp', 'Selected'), set('filter/show-camp', true), set('filter/count', add(ref('filter/count'), 1))],
                ],
              ),
              when(
                [
                  eq(ref('filter/count'), 0),
                  [
                    set('filter/chip-all', 'Selected'),
                    set('filter/show-camp', true),
                    set('filter/show-prog', true),
                    set('filter/show-meet', true),
                    set('filter/show-web', true),
                  ],
                ],
                [true, [set('proto/scratch', '-')]],
              ),
            ]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[
                when(
                  [
                    eq(ref('filter/chip-all'), 'Selected'),
                    [
                      set('filter/chip-all', 'Default'),
                      set('filter/show-camp', false),
                      set('filter/show-prog', false),
                      set('filter/show-meet', false),
                      set('filter/show-web', false),
                      set('filter/count', 0),
                    ],
                  ],
                  [true, [set('proto/scratch', '-')]],
                ),
                when(
                  [
                    eq(ref('filter/chip-camp'), 'Selected'),
                    [set('filter/chip-camp', 'Default'), set('filter/show-camp', false), set('filter/count', sub(ref('filter/count'), 1))],
                  ],
                  [
                    true,
                    [set('filter/chip-camp', 'Selected'), set('filter/show-camp', true), set('filter/count', add(ref('filter/count'), 1))],
                  ],
                ),
                when(
                  [
                    eq(ref('filter/count'), 0),
                    [
                      set('filter/chip-all', 'Selected'),
                      set('filter/show-camp', true),
                      set('filter/show-prog', true),
                      set('filter/show-meet', true),
                      set('filter/show-web', true),
                    ],
                  ],
                  [true, [set('proto/scratch', '-')]],
                ),
              ]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">معسكر</p>
            </Tap>
          </Swap>
          <Swap
            id={'10-visitor-activities-all/164:838'}
            set="filter-chip"
            init="State=Default"
            bind={{ State: 'filter/chip-prog' }}
            t={{ label: 'برنامج' }}
            className="relative shrink-0 min-h-[44px]"
            on={[
              when(
                [
                  eq(ref('filter/chip-all'), 'Selected'),
                  [
                    set('filter/chip-all', 'Default'),
                    set('filter/show-camp', false),
                    set('filter/show-prog', false),
                    set('filter/show-meet', false),
                    set('filter/show-web', false),
                    set('filter/count', 0),
                  ],
                ],
                [true, [set('proto/scratch', '-')]],
              ),
              when(
                [
                  eq(ref('filter/chip-prog'), 'Selected'),
                  [set('filter/chip-prog', 'Default'), set('filter/show-prog', false), set('filter/count', sub(ref('filter/count'), 1))],
                ],
                [
                  true,
                  [set('filter/chip-prog', 'Selected'), set('filter/show-prog', true), set('filter/count', add(ref('filter/count'), 1))],
                ],
              ),
              when(
                [
                  eq(ref('filter/count'), 0),
                  [
                    set('filter/chip-all', 'Selected'),
                    set('filter/show-camp', true),
                    set('filter/show-prog', true),
                    set('filter/show-meet', true),
                    set('filter/show-web', true),
                  ],
                ],
                [true, [set('proto/scratch', '-')]],
              ),
            ]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[
                when(
                  [
                    eq(ref('filter/chip-all'), 'Selected'),
                    [
                      set('filter/chip-all', 'Default'),
                      set('filter/show-camp', false),
                      set('filter/show-prog', false),
                      set('filter/show-meet', false),
                      set('filter/show-web', false),
                      set('filter/count', 0),
                    ],
                  ],
                  [true, [set('proto/scratch', '-')]],
                ),
                when(
                  [
                    eq(ref('filter/chip-prog'), 'Selected'),
                    [set('filter/chip-prog', 'Default'), set('filter/show-prog', false), set('filter/count', sub(ref('filter/count'), 1))],
                  ],
                  [
                    true,
                    [set('filter/chip-prog', 'Selected'), set('filter/show-prog', true), set('filter/count', add(ref('filter/count'), 1))],
                  ],
                ),
                when(
                  [
                    eq(ref('filter/count'), 0),
                    [
                      set('filter/chip-all', 'Selected'),
                      set('filter/show-camp', true),
                      set('filter/show-prog', true),
                      set('filter/show-meet', true),
                      set('filter/show-web', true),
                    ],
                  ],
                  [true, [set('proto/scratch', '-')]],
                ),
              ]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">برنامج</p>
            </Tap>
          </Swap>
          <Swap
            id={'10-visitor-activities-all/164:840'}
            set="filter-chip"
            init="State=Default"
            bind={{ State: 'filter/chip-meet' }}
            t={{ label: 'لقاء' }}
            className="relative shrink-0 min-h-[44px]"
            on={[
              when(
                [
                  eq(ref('filter/chip-all'), 'Selected'),
                  [
                    set('filter/chip-all', 'Default'),
                    set('filter/show-camp', false),
                    set('filter/show-prog', false),
                    set('filter/show-meet', false),
                    set('filter/show-web', false),
                    set('filter/count', 0),
                  ],
                ],
                [true, [set('proto/scratch', '-')]],
              ),
              when(
                [
                  eq(ref('filter/chip-meet'), 'Selected'),
                  [set('filter/chip-meet', 'Default'), set('filter/show-meet', false), set('filter/count', sub(ref('filter/count'), 1))],
                ],
                [
                  true,
                  [set('filter/chip-meet', 'Selected'), set('filter/show-meet', true), set('filter/count', add(ref('filter/count'), 1))],
                ],
              ),
              when(
                [
                  eq(ref('filter/count'), 0),
                  [
                    set('filter/chip-all', 'Selected'),
                    set('filter/show-camp', true),
                    set('filter/show-prog', true),
                    set('filter/show-meet', true),
                    set('filter/show-web', true),
                  ],
                ],
                [true, [set('proto/scratch', '-')]],
              ),
            ]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[
                when(
                  [
                    eq(ref('filter/chip-all'), 'Selected'),
                    [
                      set('filter/chip-all', 'Default'),
                      set('filter/show-camp', false),
                      set('filter/show-prog', false),
                      set('filter/show-meet', false),
                      set('filter/show-web', false),
                      set('filter/count', 0),
                    ],
                  ],
                  [true, [set('proto/scratch', '-')]],
                ),
                when(
                  [
                    eq(ref('filter/chip-meet'), 'Selected'),
                    [set('filter/chip-meet', 'Default'), set('filter/show-meet', false), set('filter/count', sub(ref('filter/count'), 1))],
                  ],
                  [
                    true,
                    [set('filter/chip-meet', 'Selected'), set('filter/show-meet', true), set('filter/count', add(ref('filter/count'), 1))],
                  ],
                ),
                when(
                  [
                    eq(ref('filter/count'), 0),
                    [
                      set('filter/chip-all', 'Selected'),
                      set('filter/show-camp', true),
                      set('filter/show-prog', true),
                      set('filter/show-meet', true),
                      set('filter/show-web', true),
                    ],
                  ],
                  [true, [set('proto/scratch', '-')]],
                ),
              ]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">لقاء</p>
            </Tap>
          </Swap>
          <Swap
            id={'10-visitor-activities-all/164:842'}
            set="filter-chip"
            init="State=Default"
            bind={{ State: 'filter/chip-web' }}
            t={{ label: 'ويبينار' }}
            className="relative shrink-0 min-h-[44px]"
            on={[
              when(
                [
                  eq(ref('filter/chip-all'), 'Selected'),
                  [
                    set('filter/chip-all', 'Default'),
                    set('filter/show-camp', false),
                    set('filter/show-prog', false),
                    set('filter/show-meet', false),
                    set('filter/show-web', false),
                    set('filter/count', 0),
                  ],
                ],
                [true, [set('proto/scratch', '-')]],
              ),
              when(
                [
                  eq(ref('filter/chip-web'), 'Selected'),
                  [set('filter/chip-web', 'Default'), set('filter/show-web', false), set('filter/count', sub(ref('filter/count'), 1))],
                ],
                [
                  true,
                  [set('filter/chip-web', 'Selected'), set('filter/show-web', true), set('filter/count', add(ref('filter/count'), 1))],
                ],
              ),
              when(
                [
                  eq(ref('filter/count'), 0),
                  [
                    set('filter/chip-all', 'Selected'),
                    set('filter/show-camp', true),
                    set('filter/show-prog', true),
                    set('filter/show-meet', true),
                    set('filter/show-web', true),
                  ],
                ],
                [true, [set('proto/scratch', '-')]],
              ),
            ]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[
                when(
                  [
                    eq(ref('filter/chip-all'), 'Selected'),
                    [
                      set('filter/chip-all', 'Default'),
                      set('filter/show-camp', false),
                      set('filter/show-prog', false),
                      set('filter/show-meet', false),
                      set('filter/show-web', false),
                      set('filter/count', 0),
                    ],
                  ],
                  [true, [set('proto/scratch', '-')]],
                ),
                when(
                  [
                    eq(ref('filter/chip-web'), 'Selected'),
                    [set('filter/chip-web', 'Default'), set('filter/show-web', false), set('filter/count', sub(ref('filter/count'), 1))],
                  ],
                  [
                    true,
                    [set('filter/chip-web', 'Selected'), set('filter/show-web', true), set('filter/count', add(ref('filter/count'), 1))],
                  ],
                ),
                when(
                  [
                    eq(ref('filter/count'), 0),
                    [
                      set('filter/chip-all', 'Selected'),
                      set('filter/show-camp', true),
                      set('filter/show-prog', true),
                      set('filter/show-meet', true),
                      set('filter/show-web', true),
                    ],
                  ],
                  [true, [set('proto/scratch', '-')]],
                ),
              ]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">ويبينار</p>
            </Tap>
          </Swap>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
          <Art name="info" className="relative text-icon-default" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
            المعسكر من شهر إلى 9 أشهر، والبرنامج من أسبوع إلى 3 أسابيع.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأنشطة المتاحة</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">الأقرب بداية</p>
          <Art name="chevron-down-20" className="relative text-icon-default" />
        </div>
        <Show when="filter/show-prog">
          <Tap
            className="relative w-full shrink-0 card-cell min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'activities'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverCyber v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-program rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">برنامج</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    برنامج مقدمة في الأمن السيبراني
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    Introduction to Cybersecurity
                  </p>
                </div>
              </div>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                أسبوعان، حضوري في الرياض
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
              </div>
              <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                    متاح التسجيل
                  </p>
                </div>
              </div>
            </div>
            <Favorite
              v="off"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              a={[[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
            />
          </Tap>
        </Show>
        <Show when="filter/show-camp">
          <Tap
            className="relative w-full shrink-0 card-cell min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'activities'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر هندسة الذكاء الاصطناعي
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    AI Engineering Bootcamp
                  </p>
                </div>
              </div>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                21 أسبوعًا، حضوري في الرياض
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
              </div>
              <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                    متاح التسجيل
                  </p>
                </div>
              </div>
            </div>
            <Favorite
              v="off"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              a={[[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
            />
          </Tap>
        </Show>
        <Show when="filter/show-camp">
          <Tap
            className="relative w-full shrink-0 card-cell min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'activities'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر التقنيات الحديثة والعوالم الافتراضية
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    Modern Technologies and Virtual Worlds Bootcamp
                  </p>
                </div>
              </div>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                7 أسابيع، حضوري في الرياض
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
              </div>
              <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 10 يناير</p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                    متاح التسجيل
                  </p>
                </div>
              </div>
            </div>
            <Favorite
              v="off"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              a={[[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
            />
          </Tap>
        </Show>
        <Show when="filter/show-meet">
          <Tap
            className="relative w-full shrink-0 card-cell min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'activities'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">لقاء</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    لقاء وكلاء الذكاء الاصطناعي: الجيل التنفيذي الجديد
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">AI Agents</p>
                </div>
              </div>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                يوم واحد، حضوري في الرياض
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
              </div>
              <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  الأربعاء 6 يناير، 7:00 م
                </p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                    متاح التسجيل
                  </p>
                </div>
              </div>
            </div>
            <Favorite
              v="off"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              a={[[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
            />
          </Tap>
        </Show>
        <Show when="filter/show-meet">
          <Tap
            className="relative w-full shrink-0 card-cell min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[go('13b-visitor-activitydetails-closed', 'forward')]}
          >
            <CoverCloud v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">لقاء</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    لقاء الابتكار التقني والاستدامة.. نحو جودة حياة أفضل
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">Tuwaiq Talk</p>
                </div>
              </div>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">يوم واحد</p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
              </div>
              <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">أُقيم 25 نوفمبر</p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-border-default rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">مغلق</p>
                </div>
              </div>
            </div>
            <Favorite
              v="off"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              a={[[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
            />
          </Tap>
        </Show>
        <Show when="filter/show-web">
          <Tap
            className="relative w-full shrink-0 card-cell min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'activities'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">ويبينار</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    ويبينار التقنية وصناعة القيمة
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">Webinar</p>
                </div>
              </div>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">يوم واحد، 7:00 م</p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
              </div>
              <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الأحد 27 ديسمبر</p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                    متاح التسجيل
                  </p>
                </div>
              </div>
            </div>
            <Favorite
              v="off"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              a={[[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
            />
          </Tap>
        </Show>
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
