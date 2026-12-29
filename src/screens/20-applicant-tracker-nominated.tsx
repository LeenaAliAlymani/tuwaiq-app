/** 20-Applicant-Tracker-Nominated — Figma 165:1718 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, ref, set, when, eq, neq, and } from '../lib/actions';
import { Button, ListRow, TopBar, TrackerStep } from '../design-system/components';

export default function Screen20ApplicantTrackerNominated() {
  return (
    <Screen name="20-applicant-tracker-nominated" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['حالة التسجيل']}
        a={[[go('20b-applicant-home-status', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Art name="chart-48" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                معسكر هندسة الذكاء الاصطناعي
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                يبدأ الأحد 14 مارس، الرياض
              </p>
            </div>
          </div>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">رقم التسجيل TQ-10482</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start pt-[20px] pb-[4px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <TrackerStep v="done-no" className="relative w-full shrink-0" t={['مسجّل', 'وصلنا تسجيلك وراجعته لجنة القبول.']} />
          <TrackerStep
            v="current-no"
            className="relative w-full shrink-0"
            t={['مرشّح', 'أنت مؤهل للاختبار. الاختيار يعتمد على نتيجة الاختبار والمقابلة.']}
          />
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-start items-start"
            on={[go('21-applicant-status-accepted', 'forward')]}
          >
            <div className="relative w-[32px] shrink-0 self-stretch flex flex-col gap-[4px] items-center">
              <div className="relative w-[32px] h-[32px] shrink-0 flex justify-center items-center bg-surface-card rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
                <div className="relative w-[8px] shrink-0 h-[8px] bg-border-strong rounded-full" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[4px] pb-[20px]">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-secondary">منضم</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                انضمامك الرسمي إلى المعسكر.
              </p>
            </div>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
          <div className="absolute left-[54px] w-[22px] top-[118px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute left-[88px] w-[18px] top-[140px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute left-[68px] w-[26px] top-[156px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <p className="w-full shrink-0 relative text-right text-[14px] font-semibold leading-[20px] text-text-primary">خطوتك التالية</p>
          <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">اختبار القبول</p>
          <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
            الأحد 10 يناير، 7:00 م، عن بعد لمدة 60 دقيقة
          </p>
          <Button
            v="inverse-default-full"
            className="relative w-[150px] min-h-[48px] shrink-0"
            t={['تفاصيل الاختبار']}
            a={[[go('20c-applicant-exam-details', 'forward')]]}
          />
        </div>
        <ListRow
          v="toggle-on"
          className="relative w-full shrink-0"
          t={['إشعارات التسجيل', 'ننبهك عند أي تغيير في الحالة', '20-applicant-tracker-nominated/I165:1707;189:9792']}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={2}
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
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'applicant'), go('10-visitor-activities-all', 'fade')] },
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
