/** 48b-Dependent-Status-Registered — Figma 306:7936 */
import { say } from '../app/people';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go } from '../lib/actions';
import { Button, ListRow, TopBar, TrackerStep } from '../design-system/components';

export default function Screen48bDependentStatusRegistered() {
  return (
    <Screen name="48b-dependent-status-registered" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['حالة التسجيل']}
        a={[[go('48a-dependent-registrations-list', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[14px] items-start pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                معسكر هندسة تطبيقات الذكاء الاصطناعي
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">معسكر</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-theme-blue-text">مسجّل</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">ناشئون</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">4 أسابيع</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الرياض</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">20 ديسمبر</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start pt-[20px] pb-[4px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <TrackerStep v="current-no" className="relative w-full shrink-0" t={['مسجّل', say('وصلنا تسجيلك من ولي أمرك عبدالله.')]} />
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
            <div className="relative w-[32px] shrink-0 self-stretch flex flex-col gap-[4px] items-center">
              <div className="relative w-[32px] h-[32px] shrink-0 flex justify-center items-center bg-surface-card rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
                <div className="relative w-[8px] shrink-0 h-[8px] bg-border-strong rounded-full" />
              </div>
              <div className="relative w-[2px] flex-1 min-h-0 bg-border-strong" />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[4px] pb-[20px]">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-secondary">مرشّح</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                ننبهك إذا انتقلتِ إلى الاختبار.
              </p>
            </div>
          </div>
          <TrackerStep v="upcoming-yes" className="relative w-full shrink-0" t={['منضم', 'انضمامك الرسمي إلى المعسكر.']} />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
          <div className="absolute left-[54px] w-[22px] top-[118px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute left-[88px] w-[18px] top-[140px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute left-[68px] w-[26px] top-[156px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <p className="w-full shrink-0 relative text-right text-[14px] font-semibold leading-[20px] text-text-primary">خطوتك التالية</p>
          <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">مراجعة تسجيلك</p>
          <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
            لجنة القبول تراجعه الآن، وننبهك بالنتيجة.
          </p>
          <Button
            v="inverse-default-full"
            className="relative w-[150px] min-h-[48px] shrink-0"
            t={[say('متابعة ملف نورة')]}
            a={[[go('48i-parent-registerchild-success', 'forward')]]}
          />
        </div>
        <ListRow
          v="toggle-on"
          className="relative w-full shrink-0"
          t={['إشعارات التسجيل', 'ننبهك عند أي تغيير في الحالة', '48b-dependent-status-registered/I306:7960;189:9792']}
        />
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
