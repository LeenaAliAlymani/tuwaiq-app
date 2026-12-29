/** 23b-Trainee-Home-SessionTimer — Figma 786:19241 */
import { After, Art, Screen, StreakDots, StreakText, Swap, TabBar, Tap, Value, img } from '../ui';
import { change, go, open, ref, set, when, eq, sub, lt } from '../lib/actions';
import {
  AssistantButton,
  Button,
  CoverAi,
  CoverCyber,
  CoverData,
  CoverWeb,
  HomeHeader,
  SectionHeader,
  StatusTag,
} from '../design-system/components';

export default function Screen23bTraineeHomeSessiontimer() {
  return (
    <Screen name="23b-trainee-home-sessiontimer" size="wide" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <div className="absolute inset-x-0 top-[calc(131px+var(--dt))] bottom-0 flex flex-col items-center overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[12px] pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                <Value of="timer/mode" />
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                بدأ المدرب المؤقت، والباقي من الوقت
              </p>
            </div>
            <div className="relative shrink-0 flex justify-end items-start overflow-hidden">
              <p className="shrink-0 text-left whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">
                <Value of="timer/left-ones" />
              </p>
              <p className="shrink-0 text-left whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">
                <Value of="timer/left-tens" />
              </p>
              <p className="shrink-0 text-left whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">:</p>
              <p className="shrink-0 text-left whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">
                <Value of="timer/left-min" />
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pr-[20px] pl-[20px]">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['معسكري الحالي']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute left-[54px] w-[22px] top-[86px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[88px] w-[18px] top-[108px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[68px] w-[26px] top-[124px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">
              معسكر تصميم تجربة المستخدم
            </p>
            <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
              8 نوفمبر – 31 ديسمبر · الأسبوع 6 من 8
            </p>
            <Button
              v="inverse-default-full-2"
              className="relative min-h-[48px] shrink-0"
              t={['صفحة المعسكر']}
              a={[[go('28-trainee-bootcamp-overview', 'fade')]]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[28px] items-end pt-[28px] pb-[24px] overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['سلسلتك اليومية']} />
            <Tap
              className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-[#6b54e538] overflow-hidden"
              style={{
                background:
                  'linear-gradient(-90deg, color-mix(in srgb, var(--streak-wash) 35%, transparent) 0%, var(--streak-wash) 100%), linear-gradient(var(--surface-card), var(--surface-card))',
              }}
              on={[
                set('nav/streak-from', 'trainee'),
                when(
                  [eq(ref('streak/today'), 'Pending'), [go('65a-streak-dailyquestion', 'forward')]],
                  [true, [go('65d-streak-celebration', 'fade')]],
                ),
              ]}
            >
              <div className="absolute left-[44px] w-[14px] top-[0px] h-[14px] bg-surface-brand-soft opacity-[0.9]" />
              <div className="absolute left-[0px] w-[22px] top-[44px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
              <div className="absolute left-[0px] w-[22px] top-[0px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
              <div className="relative w-full shrink-0 flex justify-between items-center">
                <div className="relative shrink-0 flex gap-[5px] justify-end items-center">
                  <Art name="streak-flame" className="relative" />
                  <div className="relative shrink-0 min-h-[58px] flex flex-col justify-end items-start overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[18px] font-bold leading-[28px] text-text-primary">
                      <StreakText part="title" />
                    </p>
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
                      <StreakText part="hint" />
                    </p>
                  </div>
                </div>
                <StreakDots />
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-[#6b54e526]" />
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <div className="relative shrink-0 flex flex-col gap-[2px] items-start overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[22px] text-text-action">
                    <StreakText part="question" />
                  </p>
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
                    <StreakText part="questionHint" />
                  </p>
                </div>
                <div className="relative shrink-0 flex justify-end items-start pt-[8px] pb-[8px] pr-[16px] pl-[16px] bg-action-primary rounded-[10px] overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[22px] text-text-on-action">
                    <StreakText part="cta" />
                  </p>
                </div>
              </div>
            </Tap>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
              <SectionHeader
                v="on"
                className="relative w-full min-h-[44px] shrink-0"
                t={['أهم أحداث الأسبوع', 'عرض الكل']}
                a={[[set('nav/events-from', 'timer'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]]}
              />
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
              <Tap
                className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[14px] items-start pt-[18px] pb-[18px] pr-[18px] pl-[18px] bg-surface-base rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                on={[set('nav/events-from', 'timer'), set('user/home', 'trainee'), go('23e-trainee-featuredofweek', 'forward')]}
              >
                <div className="absolute left-[250px] w-[30px] top-[6px] h-[30px] bg-surface-brand-soft rounded-[4px]" />
                <div className="absolute left-[226px] w-[18px] top-[30px] h-[18px] bg-surface-brand-soft rounded-[4px]" />
                <div className="absolute left-[8px] w-[24px] top-[150px] h-[24px] bg-surface-brand-soft rounded-[4px]" />
                <div className="relative w-full shrink-0 flex justify-between items-end overflow-hidden">
                  <div className="relative shrink-0 flex flex-col items-start overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[13px] font-medium leading-[20px] text-text-action">
                      طلاب المعسكرات
                    </p>
                    <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-action">المتميزين</p>
                  </div>
                  <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-action-primary rounded-[10px] overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">
                      20 - 24 ديسمبر
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start pt-[14px]">
                  <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                    <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                      المصممة
                    </p>
                    <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                      سارة
                    </p>
                    <div
                      className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-meet rounded-[11px] overflow-hidden"
                      style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
                    >
                      <div
                        className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                        style={{ background: `url(${img('girls-avatars')}) 99.61% 99.85% / 204.08% 207.38% no-repeat` }}
                      />
                    </div>
                  </div>
                  <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                    <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                      المصممة
                    </p>
                    <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                      لمى
                    </p>
                    <div
                      className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-program rounded-[11px] overflow-hidden"
                      style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
                    >
                      <div
                        className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                        style={{ background: `url(${img('girls-avatars')}) 99.61% 0% / 204.08% 207.38% no-repeat` }}
                      />
                    </div>
                  </div>
                  <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                    <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                      المصممة
                    </p>
                    <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                      لينا
                    </p>
                    <div
                      className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-camp rounded-[11px] overflow-hidden"
                      style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
                    >
                      <div
                        className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                        style={{ background: `url(${img('girls-avatars')}) 0% 99.85% / 204.08% 207.38% no-repeat` }}
                      />
                    </div>
                  </div>
                </div>
              </Tap>
              <Tap
                className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-surface-brand-strong rounded-[20px] overflow-hidden"
                on={[set('nav/events-from', 'timer'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]}
              >
                <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
                <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-motif-on-brand rounded-[6px] overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">لقاء</p>
                </div>
                <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-text-on-action">
                  لقاء خريجي الأمن السيبراني
                </p>
                <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
                <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-on-brand-muted">
                  الخميس · 7:00 م · المسرح
                </p>
              </Tap>
              <Tap
                className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-teal-soft rounded-[20px] overflow-hidden"
                on={[set('nav/events-from', 'timer'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]}
              >
                <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-teal-text">معرض</p>
                </div>
                <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-teal-text">
                  معرض مشاريع الخريجين
                </p>
                <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
                <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                  الأحد · 4:00 م · بهو المقر الرئيسي
                </p>
              </Tap>
              <Tap
                className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-blue-soft rounded-[20px] overflow-hidden"
                on={[set('nav/events-from', 'timer'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]}
              >
                <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-blue-text">
                    فعالية
                  </p>
                </div>
                <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-blue-text">
                  ورشة مفتوحة: مقدمة في النمذجة
                </p>
                <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
                <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                  الثلاثاء · 10:00 ص · القاعة 2
                </p>
              </Tap>
              <Tap
                className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-rose-soft rounded-[20px] overflow-hidden"
                on={[set('nav/events-from', 'timer'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]}
              >
                <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-rose-text">إعلان</p>
                </div>
                <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-rose-text">
                  تغيّر مكان ورشة اليوم
                </p>
                <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
                <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                  انتقلت الورشة إلى القاعة 5 بدلًا من القاعة 3
                </p>
              </Tap>
            </div>
            <Art name="shape-12" className="relative shrink-0" />
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
              <SectionHeader
                v="on"
                className="relative w-full min-h-[44px] shrink-0"
                t={['المعارض القادمة', 'عرض الكل']}
                a={[[set('nav/events-from', 'timer'), set('user/home', 'trainee'), go('15-shared-keyevents-list', 'forward')]]}
              />
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
              <Tap
                className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                on={[
                  set('user/name', 'شهد العتيبي'),
                  set('nav/details-from', 'timer'),
                  set('user/home', 'trainee'),
                  go('15b-shared-exhibition-details', 'forward'),
                ]}
              >
                <div
                  className="relative w-full h-[198px] shrink-0"
                  style={{ background: `url(${img('saif-expo')}) center / cover no-repeat` }}
                />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
                    <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['معرض']} />
                    <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['متاح التسجيل']} />
                  </div>
                  <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">معرض سيف</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    معرض ومسابقة الأمن والابتكار، حضوري في الرياض
                  </p>
                  <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={['سجّل حضورك']} />
                </div>
              </Tap>
              <Tap
                className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                on={[
                  set('user/name', 'شهد العتيبي'),
                  set('nav/details-from', 'timer'),
                  set('user/home', 'trainee'),
                  go('15b-shared-exhibition-details', 'forward'),
                ]}
              >
                <div className="relative w-full h-[198px] shrink-0 bg-surface-brand-strong" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
                    <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['هاكاثون']} />
                    <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['قريبًا']} />
                  </div>
                  <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
                    هاكاثون الذكاء الاصطناعي
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    تحدٍّ لمدة 48 ساعة لبناء حلول بالذكاء الاصطناعي
                  </p>
                  <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={['ذكّرني عند فتح التسجيل']} />
                </div>
              </Tap>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
              <SectionHeader
                v="on"
                className="relative w-full min-h-[44px] shrink-0"
                t={['معسكرات تناسب مجالك', 'عرض الكل']}
                a={[[set('nav/guest-home', 'personalized'), set('user/home', 'guest'), go('10-visitor-activities-all', 'forward')]]}
              />
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
              <Tap
                className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
                on={[set('nav/details-from', 'personal'), set('user/home', 'guest'), go('13-visitor-activitydetails-open', 'forward')]}
              >
                <CoverAi v="default" className="relative w-full h-[100px] shrink-0" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex justify-between items-center">
                    <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                        برنامج
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                        متاح التسجيل
                      </p>
                    </div>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                      برنامج تصميم التفاعل والحركة
                    </p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                      أسبوعان، حضوري في الرياض
                    </p>
                  </div>
                  <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    يبدأ الأحد 21 مارس
                  </p>
                </div>
              </Tap>
              <Tap
                className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
                on={[set('user/home', 'guest'), set('nav/details-from', 'personal'), go('13-visitor-activitydetails-open', 'forward')]}
              >
                <CoverCyber v="default" className="relative w-full h-[100px] shrink-0" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex justify-between items-center">
                    <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-program rounded-full overflow-hidden">
                      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                        معسكر
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                        متاح التسجيل
                      </p>
                    </div>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                      معسكر بحث تجربة المستخدم
                    </p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                      8 أسابيع، حضوري في الرياض
                    </p>
                  </div>
                  <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    يبدأ الأحد 14 مارس
                  </p>
                </div>
              </Tap>
              <Tap
                className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
                on={[set('nav/details-from', 'personal'), set('user/home', 'guest'), go('13-visitor-activitydetails-open', 'forward')]}
              >
                <CoverWeb v="default" className="relative w-full h-[100px] shrink-0" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex justify-between items-center">
                    <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                        برنامج
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                        متاح التسجيل
                      </p>
                    </div>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                      برنامج أنظمة التصميم
                    </p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                      3 أسابيع، عن بُعد
                    </p>
                  </div>
                  <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 7 مارس</p>
                </div>
              </Tap>
              <Tap
                className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
                on={[set('nav/details-from', 'personal'), set('user/home', 'guest'), go('13-visitor-activitydetails-open', 'forward')]}
              >
                <CoverData v="default" className="relative w-full h-[100px] shrink-0" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex justify-between items-center">
                    <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                        معسكر
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                        متاح التسجيل
                      </p>
                    </div>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                      معسكر تطوير الواجهات الأمامية
                    </p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                      12 أسبوعًا، حضوري في الرياض
                    </p>
                  </div>
                  <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    يبدأ الأحد 14 فبراير
                  </p>
                </div>
              </Tap>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <HomeHeader
        v="user-2"
        className="absolute inset-x-0 top-0 bleed-bar"
        t={[
          '23b-trainee-home-sessiontimer/I1021:50458;189:10213;626:2451',
          '23b-trainee-home-sessiontimer/I1021:50458;189:10213;626:2453',
          '23b-trainee-home-sessiontimer/I1021:50458;189:10213;626:2455',
          '23b-trainee-home-sessiontimer/I1021:50458;189:10213;626:2457',
          'مرحبًا شهد',
          'الأحد 20 ديسمبر',
          '23b-trainee-home-sessiontimer/I1021:50458;278:1385',
        ]}
        a={[
          [set('nav/single-from', 'timer'), set('user/name', 'شهد العتيبي'), open('sheet-44d-shared-accountswitcher-single', 'sheet')],
          [set('nav/single-from', 'timer'), set('user/name', 'شهد العتيبي'), open('sheet-44d-shared-accountswitcher-single', 'sheet')],
          [set('nav/qr-from', 'timer'), set('user/home', 'trainee'), go('24-trainee-barcode-online', 'none')],
          [
            set('nav/notifications-from', 'timer'),
            set('user/home', 'trainee'),
            change('bell', 'State=Read'),
            go('61-shared-notifications-default', 'none'),
          ],
          [
            set('nav/notifications-from', 'timer'),
            set('user/home', 'trainee'),
            change('bell', 'State=Read'),
            go('61-shared-notifications-default', 'none'),
          ],
        ]}
      />
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'trainee'), go('70-trainee-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'trainee'), go('10-visitor-activities-all', 'none')] },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'trainee'), go('63b2-trainee-journeys-shahad', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'trainee'), go('63a-trainee-profile-star', 'none')] },
        ]}
      />
      <Swap
        id={'23b-trainee-home-sessiontimer/1021:50461'}
        set="seconds-counter"
        init="Tick=A"
        className="absolute left-[4px] w-[4px] top-[calc(60px+var(--dt))] h-[4px]"
      >
        <div className="absolute left-[4px] w-[4px] top-[calc(60px+var(--dt))] h-[4px]">
          <After
            seconds={1}
            on={[
              when(
                [eq(ref('timer/left-ones'), 0), [set('timer/left-ones', 10), set('timer/left-tens', sub(ref('timer/left-tens'), 1))]],
                [true, [set('proto/scratch', '-')]],
              ),
              when(
                [lt(ref('timer/left-tens'), 0), [set('timer/left-tens', 5), set('timer/left-min', sub(ref('timer/left-min'), 1))]],
                [true, [set('proto/scratch', '-')]],
              ),
              when(
                [lt(ref('timer/left-min'), 0), [set('timer/left-min', 0), set('timer/left-tens', 0), set('timer/left-ones', 1)]],
                [true, [set('proto/scratch', '-')]],
              ),
              set('timer/left-ones', sub(ref('timer/left-ones'), 1)),
              change('seconds-counter', 'Tick=B'),
            ]}
          />
        </div>
      </Swap>
    </Screen>
  );
}
