/** 48c-Dependent-Status-Nominated — Figma 306:7852 */
import { say } from '../app/people';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, open, set } from '../lib/actions';
import { Button, ListRow, TopBar, TrackerStep } from '../design-system/components';

export default function Screen48cDependentStatusNominated() {
  return (
    <Screen name="48c-dependent-status-nominated" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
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
                برنامج مقدمة في الأمن السيبراني
              </p>
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">برنامج</p>
                <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-art-sky rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">مرشّح</p>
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
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">أسبوعان</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المكان</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الرياض</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التسجيل</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">14 ديسمبر</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start pt-[20px] pb-[4px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <TrackerStep v="done-no" className="relative w-full shrink-0" t={['مسجّل', say('وصلنا تسجيلك من ولي أمرك عبدالله.')]} />
          <TrackerStep v="current-no" className="relative w-full shrink-0" t={['مرشّح', 'أنتِ مؤهلة للاختبار. الاختيار يعتمد على نتيجته.']} />
          <TrackerStep v="upcoming-yes" className="relative w-full shrink-0" t={['منضم', 'انضمامك الرسمي إلى المعسكر.']} />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
          <div className="absolute left-[54px] w-[22px] top-[118px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute left-[88px] w-[18px] top-[140px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute left-[68px] w-[26px] top-[156px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <p className="w-full shrink-0 relative text-right text-[14px] font-semibold leading-[20px] text-text-primary">خطوتك التالية</p>
          <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">اختبار القبول</p>
          <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
            الأحد 3 يناير، 4:00 م، في مقر الأكاديمية
          </p>
          <Button
            v="inverse-default-full"
            className="relative w-[150px] min-h-[48px] shrink-0"
            t={['تفاصيل الاختبار']}
            a={[
              [
                set('toast/title', 'موعدك محفوظ'),
                set('toast/body', 'الأحد 10 يناير، 7:00 م، عن بعد.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
        </div>
        <ListRow
          v="toggle-on"
          className="relative w-full shrink-0"
          t={['إشعارات التسجيل', 'ننبهك عند أي تغيير في الحالة', '48c-dependent-status-nominated/I306:7876;189:9792']}
        />
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
