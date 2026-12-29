/** 53b-Trainer-Assignment-DateTime — Figma 493:26691 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { back, change, go, ref, set, when, eq, add } from '../lib/actions';
import { Button, FilterChip, Input, ListRow, TopBar } from '../design-system/components';

export default function Screen53bTrainerAssignmentDatetime() {
  return (
    <Screen name="53b-trainer-assignment-datetime" className="bg-surface-base">
      <div className="absolute inset-x-0 inset-y-0 flex flex-col items-start bg-surface-base overflow-hidden">
        <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
        <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
        <StatusBarSpace />
        <TopBar
          v="none"
          className="relative w-full min-h-[56px] shrink-0"
          t={['مهمة جديدة']}
          a={[[go('50b-trainer-bootcamp-default', 'back')]]}
        />
        <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
            <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">نوع المهمة</p>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
              <FilterChip
                v="selected-2"
                className="relative shrink-0 min-h-[44px]"
                t={['واجب']}
                a={[[go('53-trainer-createtask-homework', 'fade')]]}
              />
              <FilterChip
                v="default-2"
                className="relative shrink-0 min-h-[44px]"
                t={['نشاط']}
                a={[[go('53e-trainer-createtask-activity', 'fade')]]}
              />
            </div>
          </div>
          <Input
            v="filled"
            className="relative w-full shrink-0"
            t={['العنوان', '53|العنوان|تقرير اختبار المستخدم', 'تقرير اختبار المستخدم', 'العنوان']}
          />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الوصف</p>
            <div className="relative w-full min-h-[76px] shrink-0 flex flex-col items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
              <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
                لخّص نتائج 3 جلسات اختبار، واقترح أهم 3 تحسينات على النموذج.
              </p>
            </div>
          </div>
          <Input
            v="filled-3"
            className="relative w-full shrink-0"
            t={['موعد التسليم', '53|موعد التسليم|الأحد 27 ديسمبر، 11:59 م', 'الأحد 27 ديسمبر، 11:59 م', 'موعد التسليم']}
          />
          <Input v="filled" className="relative w-full shrink-0" t={['الدرجة الكاملة', '53|الدرجة الكاملة|100', '100', 'الدرجة الكاملة']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المرفقات</p>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center pt-[12px] pb-[12px] pr-[20px] pl-[20px] bg-surface-sheet rounded-[16px] outline-[1px] outline-dashed -outline-offset-[1px] outline-border-strong">
              <Art name="upload" className="relative text-icon-default" />
              <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">أضف ملفًا أو رابطًا</p>
              <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
                صورة أو PDF، حتى 50 ميجابايت
              </p>
            </div>
          </div>
          <ListRow
            v="toggle-off"
            className="relative w-full shrink-0"
            t={['إشعار المتدربين عند النشر', 'يصل إلى 20 متدربًا', '53b-trainer-assignment-datetime/I677:20574;189:9799']}
          />
          <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
        </div>
        <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Button v="primary-default-full-2" className="relative flex-1 min-w-0 min-h-[48px]" t={['نشر']} />
            <div className="relative flex-1 min-w-0 min-h-[48px] flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
              <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">حفظ مسودة</p>
            </div>
          </div>
        </div>
      </div>
      <Tap
        className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.6]"
        on={[
          when([eq(ref('task/type'), 'واجب'), [go('53-trainer-createtask-homework', 'fade')]], [true, []]),
          when([eq(ref('task/type'), 'مشروع'), [go('53c-trainer-createtask-project', 'fade')]], [true, []]),
          when([eq(ref('task/type'), 'نشاط'), [go('53e-trainer-createtask-activity', 'fade')]], [true, []]),
        ]}
        label="تعتيم"
      ></Tap>
      <div
        className="absolute inset-x-0 top-[calc(305px+var(--dt))] bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px]"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">موعد التسليم</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[back()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
            <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">ديسمبر 2026</p>
            <div className="relative w-[353px] wide-row h-[244px] shrink-0">
              <Swap
                id={'53b-trainer-assignment-datetime/I833:37728;833:2659;833:37740'}
                set="picker-day"
                init="Day=27"
                bind={{ Day: 'due/day' }}
                className="absolute left-[0px] w-[353px] top-[0px] bottom-[0px]"
              >
                <div className="absolute left-[0px] w-[353px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[307.79px] w-[40px] top-[202px] h-[40px] bg-surface-brand-soft rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
                </div>
              </Swap>
              <p className="absolute left-[302.57px] w-[50.43px] top-[0px] h-[16px] text-center text-[12px] font-medium leading-[16px] text-text-secondary">
                أحد
              </p>
              <p className="absolute left-[252.14px] w-[50.43px] top-[0px] h-[16px] text-center text-[12px] font-medium leading-[16px] text-text-secondary">
                اثنين
              </p>
              <p className="absolute left-[201.71px] w-[50.43px] top-[0px] h-[16px] text-center text-[12px] font-medium leading-[16px] text-text-secondary">
                ثلاثاء
              </p>
              <p className="absolute left-[151.29px] w-[50.43px] top-[0px] h-[16px] text-center text-[12px] font-medium leading-[16px] text-text-secondary">
                أربعاء
              </p>
              <p className="absolute left-[100.86px] w-[50.43px] top-[0px] h-[16px] text-center text-[12px] font-medium leading-[16px] text-text-secondary">
                خميس
              </p>
              <p className="absolute left-[50.43px] w-[50.43px] top-[0px] h-[16px] text-center text-[12px] font-medium leading-[16px] text-text-secondary">
                جمعة
              </p>
              <p className="absolute left-[0px] w-[50.43px] top-[0px] h-[16px] text-center text-[12px] font-medium leading-[16px] text-text-secondary">
                سبت
              </p>
              <div className="absolute left-[204.93px] w-[44px] top-[24px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">1</p>
              </div>
              <div className="absolute left-[154.5px] w-[44px] top-[24px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">2</p>
              </div>
              <div className="absolute left-[104.07px] w-[44px] top-[24px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">3</p>
              </div>
              <div className="absolute left-[53.64px] w-[44px] top-[24px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">4</p>
              </div>
              <div className="absolute left-[3.21px] w-[44px] top-[24px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">5</p>
              </div>
              <div className="absolute left-[305.79px] w-[44px] top-[68px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">6</p>
              </div>
              <div className="absolute left-[255.36px] w-[44px] top-[68px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">7</p>
              </div>
              <div className="absolute left-[204.93px] w-[44px] top-[68px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">8</p>
              </div>
              <div className="absolute left-[154.5px] w-[44px] top-[68px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">9</p>
              </div>
              <div className="absolute left-[104.07px] w-[44px] top-[68px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">10</p>
              </div>
              <div className="absolute left-[53.64px] w-[44px] top-[68px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">11</p>
              </div>
              <div className="absolute left-[3.21px] w-[44px] top-[68px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">12</p>
              </div>
              <div className="absolute left-[305.79px] w-[44px] top-[112px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">13</p>
              </div>
              <div className="absolute left-[255.36px] w-[44px] top-[112px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">14</p>
              </div>
              <div className="absolute left-[204.93px] w-[44px] top-[112px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">15</p>
              </div>
              <div className="absolute left-[154.5px] w-[44px] top-[112px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">16</p>
              </div>
              <div className="absolute left-[104.07px] w-[44px] top-[112px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">17</p>
              </div>
              <div className="absolute left-[53.64px] w-[44px] top-[112px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">18</p>
              </div>
              <div className="absolute left-[3.21px] w-[44px] top-[112px] h-[44px] flex justify-center items-center opacity-[0.6] overflow-hidden">
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">19</p>
              </div>
              <Tap
                className="absolute left-[305.79px] w-[44px] top-[156px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '20'),
                  set('due/day-text', 'الأحد 20 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">20</p>
              </Tap>
              <Tap
                className="absolute left-[255.36px] w-[44px] top-[156px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '21'),
                  set('due/day-text', 'الاثنين 21 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">21</p>
              </Tap>
              <Tap
                className="absolute left-[204.93px] w-[44px] top-[156px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '22'),
                  set('due/day-text', 'الثلاثاء 22 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">22</p>
              </Tap>
              <Tap
                className="absolute left-[154.5px] w-[44px] top-[156px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '23'),
                  set('due/day-text', 'الأربعاء 23 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">23</p>
              </Tap>
              <Tap
                className="absolute left-[104.07px] w-[44px] top-[156px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '24'),
                  set('due/day-text', 'الخميس 24 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">24</p>
              </Tap>
              <Tap
                className="absolute left-[53.64px] w-[44px] top-[156px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '25'),
                  set('due/day-text', 'الجمعة 25 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">25</p>
              </Tap>
              <Tap
                className="absolute left-[3.21px] w-[44px] top-[156px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '26'),
                  set('due/day-text', 'السبت 26 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">26</p>
              </Tap>
              <Tap
                className="absolute left-[305.79px] w-[44px] top-[200px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '27'),
                  set('due/day-text', 'الأحد 27 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">27</p>
              </Tap>
              <Tap
                className="absolute left-[255.36px] w-[44px] top-[200px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '28'),
                  set('due/day-text', 'الاثنين 28 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">28</p>
              </Tap>
              <Tap
                className="absolute left-[204.93px] w-[44px] top-[200px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '29'),
                  set('due/day-text', 'الثلاثاء 29 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">29</p>
              </Tap>
              <Tap
                className="absolute left-[154.5px] w-[44px] top-[200px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '30'),
                  set('due/day-text', 'الأربعاء 30 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">30</p>
              </Tap>
              <Tap
                className="absolute left-[104.07px] w-[44px] top-[200px] h-[44px] flex justify-center items-center overflow-hidden"
                on={[
                  set('due/day', '31'),
                  set('due/day-text', 'الخميس 31 ديسمبر، '),
                  set('due/label', add(ref('due/day-text'), ref('due/time-text'))),
                ]}
              >
                <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">31</p>
              </Tap>
            </div>
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الوقت</p>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
              <Swap
                id={'53b-trainer-assignment-datetime/I833:37728;833:2659;833:37814'}
                set="filter-chip"
                init="State=Default"
                t={{ label: '6:00 م' }}
                className="relative shrink-0 min-h-[44px]"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <Tap
                  className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                  on={[change('filter-chip', 'State=Selected')]}
                >
                  <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">6:00 م</p>
                </Tap>
              </Swap>
              <Swap
                id={'53b-trainer-assignment-datetime/I833:37728;833:2659;833:37813'}
                set="filter-chip"
                init="State=Default"
                t={{ label: '9:00 م' }}
                className="relative shrink-0 min-h-[44px]"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <Tap
                  className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                  on={[change('filter-chip', 'State=Selected')]}
                >
                  <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">9:00 م</p>
                </Tap>
              </Swap>
              <Swap
                id={'53b-trainer-assignment-datetime/I833:37728;833:2659;833:37812'}
                set="filter-chip"
                init="State=Selected"
                t={{ label: '11:59 م' }}
                className="relative shrink-0 min-h-[44px]"
                on={[change('filter-chip', 'State=Default')]}
              >
                <Tap
                  className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                  on={[change('filter-chip', 'State=Default')]}
                >
                  <Art name="check-2" className="relative text-text-on-action" />
                  <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                    11:59 م
                  </p>
                </Tap>
              </Swap>
            </div>
            <Button
              v="primary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['تأكيد الموعد']}
              a={[
                [
                  when([eq(ref('task/type'), 'واجب'), [go('53-trainer-createtask-homework', 'fade')]], [true, []]),
                  when([eq(ref('task/type'), 'مشروع'), [go('53c-trainer-createtask-project', 'fade')]], [true, []]),
                  when([eq(ref('task/type'), 'نشاط'), [go('53e-trainer-createtask-activity', 'fade')]], [true, []]),
                ],
              ]}
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
