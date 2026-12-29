/** 63f2-Profile-Initiative-Details — Figma 650:29506 */
import { Art, Screen, StatusBarSpace, TabBar, Tap, Value } from '../ui';
import { back, go, ref, when, eq, neq, and } from '../lib/actions';
import { Button, FilterChip, TopBar } from '../design-system/components';

export default function Screen63f2ProfileInitiativeDetails() {
  return (
    <Screen name="63f2-profile-initiative-details" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['المبادرات']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'back')]],
              [true, [go('63f-profile-initiatives', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[373px] wide-row shrink-0 flex gap-[8px] items-center overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
          <FilterChip v="selected" className="relative shrink-0 min-h-[44px]" t={['الكل']} />
          <FilterChip v="default" className="relative shrink-0 min-h-[44px]" t={['المعسكرات']} />
          <FilterChip v="default" className="relative shrink-0 min-h-[44px]" t={['البرامج']} />
          <FilterChip v="default" className="relative shrink-0 min-h-[44px]" t={['اللقاءات']} />
          <FilterChip v="default" className="relative shrink-0 min-h-[44px]" t={['الويبينارات']} />
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                معسكر تصميم تجربة المستخدم
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">معسكر</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-success rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">منضم</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">كبار</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">8 أسابيع</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">غير محدد</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">7/8/2026</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-center items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[10px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
              <Art name="requests-18" className="relative text-text-action" />
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">تقييم</p>
            </div>
            <div className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                المزيد من التفاصيل
              </p>
              <Art name="arrow-left" className="relative text-text-action" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">أمن الأنظمة التشغيلية</p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">ويبينار</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-success rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">منضم</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">كبار</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">يوم واحد</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">غير محدد</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">26/1/2025</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-center items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[10px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
              <Art name="requests-18" className="relative text-text-action" />
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">تقييم</p>
            </div>
            <div className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                المزيد من التفاصيل
              </p>
              <Art name="arrow-left" className="relative text-text-action" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                التقنية وصناعة القيمة: كيف تتحول الحلول الرقمية إلى أثر حقيقي؟
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">ويبينار</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-theme-blue-text">مسجّل</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">كبار</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">يوم واحد</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">غير محدد</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">20/12/2026</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                المزيد من التفاصيل
              </p>
              <Art name="arrow-left" className="relative text-text-action" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                البرنامج التحضيري للشهادة الدولية في مبادئ الشبكات والأمن السيبراني
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">برنامج</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-error rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-error">مستبعد</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">كبار</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">4 أسابيع</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">غير محدد</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">20/1/2026</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                المزيد من التفاصيل
              </p>
              <Art name="arrow-left" className="relative text-text-action" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] items-end pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                تحليل البيانات باستخدام Excel
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">برنامج</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-error rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-error">مستبعد</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">كبار</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">أسبوع</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">غير محدد</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">31/7/2025</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-art-sky rounded-[10px] overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                المزيد من التفاصيل
              </p>
              <Art name="arrow-left" className="relative text-text-action" />
            </div>
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={3}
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
      <Tap
        className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.6]"
        on={[go('63f-profile-initiatives', 'fade')]}
        label="تعتيم"
      ></Tap>
      <div
        className="absolute inset-x-0 top-[calc(415px+var(--dt))] bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px]"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">تفاصيل المبادرة</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[back()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pb-[40px] overflow-hidden">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              <Value of="initiative/title" />
            </p>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-base rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">النوع</p>
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  <Value of="initiative/type" />
                </p>
              </div>
              <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الحالة</p>
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  <Value of="initiative/status" />
                </p>
              </div>
              <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">المدة</p>
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  <Value of="initiative/duration" />
                </p>
              </div>
              <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
                  تاريخ التسجيل
                </p>
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  <Value of="initiative/date" />
                </p>
              </div>
            </div>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              <Value of="initiative/note" />
            </p>
            <Button
              v="primary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['تمام']}
              a={[
                [
                  when(
                    [eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'fade')]],
                    [true, [go('63f-profile-initiatives', 'fade')]],
                  ),
                ],
              ]}
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
