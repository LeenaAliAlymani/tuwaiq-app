/** Overlay / 11-Visitor-Filter-Sheet — Figma 852:36123 */
import { Art, Screen, Swap, Tap, Value } from '../ui';
import { close, go, open, ref, set, when, eq } from '../lib/actions';
import { Button } from '../design-system/components';

export default function ScreenSheet11VisitorFilterSheet() {
  return (
    <Screen name="sheet-11-visitor-filter-sheet" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">تصفية الأنشطة</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[close()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full h-[595px] shrink-0 flex flex-col gap-[20px] items-start overflow-y-auto overscroll-contain scrollbar-none">
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المجالات الرئيسية</p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36132'}
                  set="filter-chip"
                  init="State=Selected"
                  bind={{ State: 'filter/المجالات الرئيسية/علم البيانات والذكاء الاصطناعي' }}
                  t={{ label: 'علم البيانات والذكاء الاصطناعي' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [
                        eq(ref('filter/المجالات الرئيسية/علم البيانات والذكاء الاصطناعي'), 'Selected'),
                        [set('filter/المجالات الرئيسية/علم البيانات والذكاء الاصطناعي', 'Default')],
                      ],
                      [true, [set('filter/المجالات الرئيسية/علم البيانات والذكاء الاصطناعي', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                    on={[
                      when(
                        [
                          eq(ref('filter/المجالات الرئيسية/علم البيانات والذكاء الاصطناعي'), 'Selected'),
                          [set('filter/المجالات الرئيسية/علم البيانات والذكاء الاصطناعي', 'Default')],
                        ],
                        [true, [set('filter/المجالات الرئيسية/علم البيانات والذكاء الاصطناعي', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <Art name="check-2" className="relative text-text-on-action" />
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                      علم البيانات والذكاء الاصطناعي
                    </p>
                  </Tap>
                </Swap>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36135'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المجالات الرئيسية/الأمن السيبراني' }}
                  t={{ label: 'الأمن السيبراني' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [
                        eq(ref('filter/المجالات الرئيسية/الأمن السيبراني'), 'Selected'),
                        [set('filter/المجالات الرئيسية/الأمن السيبراني', 'Default')],
                      ],
                      [true, [set('filter/المجالات الرئيسية/الأمن السيبراني', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [
                          eq(ref('filter/المجالات الرئيسية/الأمن السيبراني'), 'Selected'),
                          [set('filter/المجالات الرئيسية/الأمن السيبراني', 'Default')],
                        ],
                        [true, [set('filter/المجالات الرئيسية/الأمن السيبراني', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      الأمن السيبراني
                    </p>
                  </Tap>
                </Swap>
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36134'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المجالات الرئيسية/الحوسبة السحابية' }}
                  t={{ label: 'الحوسبة السحابية' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [
                        eq(ref('filter/المجالات الرئيسية/الحوسبة السحابية'), 'Selected'),
                        [set('filter/المجالات الرئيسية/الحوسبة السحابية', 'Default')],
                      ],
                      [true, [set('filter/المجالات الرئيسية/الحوسبة السحابية', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [
                          eq(ref('filter/المجالات الرئيسية/الحوسبة السحابية'), 'Selected'),
                          [set('filter/المجالات الرئيسية/الحوسبة السحابية', 'Default')],
                        ],
                        [true, [set('filter/المجالات الرئيسية/الحوسبة السحابية', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      الحوسبة السحابية
                    </p>
                  </Tap>
                </Swap>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36138'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المجالات الرئيسية/هندسة البرمجيات' }}
                  t={{ label: 'هندسة البرمجيات' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [
                        eq(ref('filter/المجالات الرئيسية/هندسة البرمجيات'), 'Selected'),
                        [set('filter/المجالات الرئيسية/هندسة البرمجيات', 'Default')],
                      ],
                      [true, [set('filter/المجالات الرئيسية/هندسة البرمجيات', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [
                          eq(ref('filter/المجالات الرئيسية/هندسة البرمجيات'), 'Selected'),
                          [set('filter/المجالات الرئيسية/هندسة البرمجيات', 'Default')],
                        ],
                        [true, [set('filter/المجالات الرئيسية/هندسة البرمجيات', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      هندسة البرمجيات
                    </p>
                  </Tap>
                </Swap>
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36137'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المجالات الرئيسية/أنظمة الشبكات' }}
                  t={{ label: 'أنظمة الشبكات' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [
                        eq(ref('filter/المجالات الرئيسية/أنظمة الشبكات'), 'Selected'),
                        [set('filter/المجالات الرئيسية/أنظمة الشبكات', 'Default')],
                      ],
                      [true, [set('filter/المجالات الرئيسية/أنظمة الشبكات', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [
                          eq(ref('filter/المجالات الرئيسية/أنظمة الشبكات'), 'Selected'),
                          [set('filter/المجالات الرئيسية/أنظمة الشبكات', 'Default')],
                        ],
                        [true, [set('filter/المجالات الرئيسية/أنظمة الشبكات', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      أنظمة الشبكات
                    </p>
                  </Tap>
                </Swap>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36140'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المجالات الرئيسية/تطوير البرمجيات والتطبيقات' }}
                  t={{ label: 'تطوير البرمجيات والتطبيقات' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [
                        eq(ref('filter/المجالات الرئيسية/تطوير البرمجيات والتطبيقات'), 'Selected'),
                        [set('filter/المجالات الرئيسية/تطوير البرمجيات والتطبيقات', 'Default')],
                      ],
                      [true, [set('filter/المجالات الرئيسية/تطوير البرمجيات والتطبيقات', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [
                          eq(ref('filter/المجالات الرئيسية/تطوير البرمجيات والتطبيقات'), 'Selected'),
                          [set('filter/المجالات الرئيسية/تطوير البرمجيات والتطبيقات', 'Default')],
                        ],
                        [true, [set('filter/المجالات الرئيسية/تطوير البرمجيات والتطبيقات', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      تطوير البرمجيات والتطبيقات
                    </p>
                  </Tap>
                </Swap>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36143'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المجالات الرئيسية/هندسة الميكاترونكس' }}
                  t={{ label: 'هندسة الميكاترونكس' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [
                        eq(ref('filter/المجالات الرئيسية/هندسة الميكاترونكس'), 'Selected'),
                        [set('filter/المجالات الرئيسية/هندسة الميكاترونكس', 'Default')],
                      ],
                      [true, [set('filter/المجالات الرئيسية/هندسة الميكاترونكس', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [
                          eq(ref('filter/المجالات الرئيسية/هندسة الميكاترونكس'), 'Selected'),
                          [set('filter/المجالات الرئيسية/هندسة الميكاترونكس', 'Default')],
                        ],
                        [true, [set('filter/المجالات الرئيسية/هندسة الميكاترونكس', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      هندسة الميكاترونكس
                    </p>
                  </Tap>
                </Swap>
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36142'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المجالات الرئيسية/البرامج التنفيذية' }}
                  t={{ label: 'البرامج التنفيذية' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [
                        eq(ref('filter/المجالات الرئيسية/البرامج التنفيذية'), 'Selected'),
                        [set('filter/المجالات الرئيسية/البرامج التنفيذية', 'Default')],
                      ],
                      [true, [set('filter/المجالات الرئيسية/البرامج التنفيذية', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [
                          eq(ref('filter/المجالات الرئيسية/البرامج التنفيذية'), 'Selected'),
                          [set('filter/المجالات الرئيسية/البرامج التنفيذية', 'Default')],
                        ],
                        [true, [set('filter/المجالات الرئيسية/البرامج التنفيذية', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      البرامج التنفيذية
                    </p>
                  </Tap>
                </Swap>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الفئة</p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36148'}
                  set="filter-chip"
                  init="State=Selected"
                  bind={{ State: 'filter/الفئة/كبار' }}
                  t={{ label: 'كبار' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/الفئة/كبار'), 'Selected'), [set('filter/الفئة/كبار', 'Default')]],
                      [true, [set('filter/الفئة/كبار', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                    on={[
                      when(
                        [eq(ref('filter/الفئة/كبار'), 'Selected'), [set('filter/الفئة/كبار', 'Default')]],
                        [true, [set('filter/الفئة/كبار', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <Art name="check-2" className="relative text-text-on-action" />
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                      كبار
                    </p>
                  </Tap>
                </Swap>
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36147'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/الفئة/ناشئون' }}
                  t={{ label: 'ناشئون' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/الفئة/ناشئون'), 'Selected'), [set('filter/الفئة/ناشئون', 'Default')]],
                      [true, [set('filter/الفئة/ناشئون', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [eq(ref('filter/الفئة/ناشئون'), 'Selected'), [set('filter/الفئة/ناشئون', 'Default')]],
                        [true, [set('filter/الفئة/ناشئون', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      ناشئون
                    </p>
                  </Tap>
                </Swap>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المستوى</p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36154'}
                  set="filter-chip"
                  init="State=Selected"
                  bind={{ State: 'filter/المستوى/مبتدئ' }}
                  t={{ label: 'مبتدئ' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/المستوى/مبتدئ'), 'Selected'), [set('filter/المستوى/مبتدئ', 'Default')]],
                      [true, [set('filter/المستوى/مبتدئ', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                    on={[
                      when(
                        [eq(ref('filter/المستوى/مبتدئ'), 'Selected'), [set('filter/المستوى/مبتدئ', 'Default')]],
                        [true, [set('filter/المستوى/مبتدئ', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <Art name="check-2" className="relative text-text-on-action" />
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                      مبتدئ
                    </p>
                  </Tap>
                </Swap>
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36153'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المستوى/متوسط' }}
                  t={{ label: 'متوسط' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/المستوى/متوسط'), 'Selected'), [set('filter/المستوى/متوسط', 'Default')]],
                      [true, [set('filter/المستوى/متوسط', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [eq(ref('filter/المستوى/متوسط'), 'Selected'), [set('filter/المستوى/متوسط', 'Default')]],
                        [true, [set('filter/المستوى/متوسط', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      متوسط
                    </p>
                  </Tap>
                </Swap>
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36152'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المستوى/متقدم' }}
                  t={{ label: 'متقدم' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/المستوى/متقدم'), 'Selected'), [set('filter/المستوى/متقدم', 'Default')]],
                      [true, [set('filter/المستوى/متقدم', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [eq(ref('filter/المستوى/متقدم'), 'Selected'), [set('filter/المستوى/متقدم', 'Default')]],
                        [true, [set('filter/المستوى/متقدم', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      متقدم
                    </p>
                  </Tap>
                </Swap>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نمط الحضور</p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36159'}
                  set="filter-chip"
                  init="State=Selected"
                  bind={{ State: 'filter/نمط الحضور/حضوري' }}
                  t={{ label: 'حضوري' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/نمط الحضور/حضوري'), 'Selected'), [set('filter/نمط الحضور/حضوري', 'Default')]],
                      [true, [set('filter/نمط الحضور/حضوري', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                    on={[
                      when(
                        [eq(ref('filter/نمط الحضور/حضوري'), 'Selected'), [set('filter/نمط الحضور/حضوري', 'Default')]],
                        [true, [set('filter/نمط الحضور/حضوري', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <Art name="check-2" className="relative text-text-on-action" />
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                      حضوري
                    </p>
                  </Tap>
                </Swap>
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36158'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/نمط الحضور/عن بعد' }}
                  t={{ label: 'عن بعد' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/نمط الحضور/عن بعد'), 'Selected'), [set('filter/نمط الحضور/عن بعد', 'Default')]],
                      [true, [set('filter/نمط الحضور/عن بعد', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [eq(ref('filter/نمط الحضور/عن بعد'), 'Selected'), [set('filter/نمط الحضور/عن بعد', 'Default')]],
                        [true, [set('filter/نمط الحضور/عن بعد', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      عن بعد
                    </p>
                  </Tap>
                </Swap>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المدة</p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36164'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المدة/أسبوع أو أقل' }}
                  t={{ label: 'أسبوع أو أقل' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/المدة/أسبوع أو أقل'), 'Selected'), [set('filter/المدة/أسبوع أو أقل', 'Default')]],
                      [true, [set('filter/المدة/أسبوع أو أقل', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [eq(ref('filter/المدة/أسبوع أو أقل'), 'Selected'), [set('filter/المدة/أسبوع أو أقل', 'Default')]],
                        [true, [set('filter/المدة/أسبوع أو أقل', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      أسبوع أو أقل
                    </p>
                  </Tap>
                </Swap>
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36163'}
                  set="filter-chip"
                  init="State=Default"
                  bind={{ State: 'filter/المدة/حتى 4 أسابيع' }}
                  t={{ label: 'حتى 4 أسابيع' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/المدة/حتى 4 أسابيع'), 'Selected'), [set('filter/المدة/حتى 4 أسابيع', 'Default')]],
                      [true, [set('filter/المدة/حتى 4 أسابيع', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                    on={[
                      when(
                        [eq(ref('filter/المدة/حتى 4 أسابيع'), 'Selected'), [set('filter/المدة/حتى 4 أسابيع', 'Default')]],
                        [true, [set('filter/المدة/حتى 4 أسابيع', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                      حتى 4 أسابيع
                    </p>
                  </Tap>
                </Swap>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Swap
                  id={'sheet-11-visitor-filter-sheet/I852:36126;833:2659;852:36166'}
                  set="filter-chip"
                  init="State=Selected"
                  bind={{ State: 'filter/المدة/أكثر من 4 أسابيع' }}
                  t={{ label: 'أكثر من 4 أسابيع' }}
                  className="relative shrink-0 min-h-[44px]"
                  on={[
                    when(
                      [eq(ref('filter/المدة/أكثر من 4 أسابيع'), 'Selected'), [set('filter/المدة/أكثر من 4 أسابيع', 'Default')]],
                      [true, [set('filter/المدة/أكثر من 4 أسابيع', 'Selected')]],
                    ),
                    set('filter/cta', 'عرض النتائج'),
                  ]}
                >
                  <Tap
                    className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                    on={[
                      when(
                        [eq(ref('filter/المدة/أكثر من 4 أسابيع'), 'Selected'), [set('filter/المدة/أكثر من 4 أسابيع', 'Default')]],
                        [true, [set('filter/المدة/أكثر من 4 أسابيع', 'Selected')]],
                      ),
                      set('filter/cta', 'عرض النتائج'),
                    ]}
                  >
                    <Art name="check-2" className="relative text-text-on-action" />
                    <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                      أكثر من 4 أسابيع
                    </p>
                  </Tap>
                </Swap>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex flex-col items-start">
              <Tap
                className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
                on={[
                  when(
                    [eq(ref('filter/region'), 'منطقة الرياض'), [set('filter/region', 'كل المناطق')]],
                    [true, [set('filter/region', 'منطقة الرياض')]],
                  ),
                ]}
              >
                <Art name="map-pin-24" className="relative text-icon-default" />
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المنطقة</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    <Value of="filter/region" />
                  </p>
                </div>
                <div className="relative w-[20px] shrink-0 h-[20px]">
                  <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
                </div>
              </Tap>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <Tap
                className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
                on={[
                  when(
                    [eq(ref('filter/start'), 'من 1 يناير إلى 31 مارس'), [set('filter/start', 'أي وقت')]],
                    [true, [set('filter/start', 'من 1 يناير إلى 31 مارس')]],
                  ),
                ]}
              >
                <Art name="calendar-24" className="relative text-icon-default" />
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">يبدأ</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    <Value of="filter/start" />
                  </p>
                </div>
                <div className="relative w-[20px] shrink-0 h-[20px]">
                  <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
                </div>
              </Tap>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <Tap
                className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
                on={[
                  when(
                    [eq(ref('filter/job'), 'محلل بيانات'), [set('filter/job', 'كل المسميات')]],
                    [true, [set('filter/job', 'محلل بيانات')]],
                  ),
                ]}
              >
                <Art name="briefcase-24" className="relative text-icon-default" />
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المسمى الوظيفي</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    <Value of="filter/job" />
                  </p>
                </div>
                <div className="relative w-[20px] shrink-0 h-[20px]">
                  <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
                </div>
              </Tap>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col items-start pt-[16px] pb-[24px] bg-surface-sheet">
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
              <Button
                v="primary-default-full"
                className="relative flex-1 min-w-0 min-h-[48px]"
                t={['عرض 3 أنشطة']}
                a={[[go('10-visitor-activities-all', 'fade')]]}
              />
              <Button
                v="secondary-default-full"
                className="relative w-[130px] shrink-0 min-h-[48px]"
                t={['إعادة تعيين']}
                a={[
                  [
                    set('filter/المجالات الرئيسية/علم البيانات والذكاء الاصطناعي', 'Default'),
                    set('filter/المجالات الرئيسية/الحوسبة السحابية', 'Default'),
                    set('filter/المجالات الرئيسية/الأمن السيبراني', 'Default'),
                    set('filter/المجالات الرئيسية/أنظمة الشبكات', 'Default'),
                    set('filter/المجالات الرئيسية/هندسة البرمجيات', 'Default'),
                    set('filter/المجالات الرئيسية/تطوير البرمجيات والتطبيقات', 'Default'),
                    set('filter/المجالات الرئيسية/البرامج التنفيذية', 'Default'),
                    set('filter/المجالات الرئيسية/هندسة الميكاترونكس', 'Default'),
                    set('filter/الفئة/ناشئون', 'Default'),
                    set('filter/الفئة/كبار', 'Default'),
                    set('filter/المستوى/متقدم', 'Default'),
                    set('filter/المستوى/متوسط', 'Default'),
                    set('filter/المستوى/مبتدئ', 'Default'),
                    set('filter/نمط الحضور/عن بعد', 'Default'),
                    set('filter/نمط الحضور/حضوري', 'Default'),
                    set('filter/المدة/حتى 4 أسابيع', 'Default'),
                    set('filter/المدة/أسبوع أو أقل', 'Default'),
                    set('filter/المدة/أكثر من 4 أسابيع', 'Default'),
                    set('filter/المنطقة', 'كل المناطق'),
                    set('filter/يبدأ', 'أي وقت'),
                    set('filter/المسمى الوظيفي', 'كل المسميات'),
                    set('filter/cta', 'عرض كل الأنشطة'),
                    set('toast/title', 'رجّعنا التصفية'),
                    set('toast/body', 'ألغينا كل الخيارات، وتشوف الآن كل الأنشطة.'),
                    open('00c-shared-toastoverlay', 'fade'),
                  ],
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </Screen>
  );
}
