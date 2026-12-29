/** 48e-Dependent-Status-Excluded — Figma 306:7667 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, open, set } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen48eDependentStatusExcluded() {
  return (
    <Screen name="48e-dependent-status-excluded" minHeight={630} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['حالة التسجيل']}
        a={[[go('48a-dependent-registrations-list', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[14px] items-start pt-[14px] pb-[14px] pr-[14px] pl-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
            <Art name="logo-mark-48" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">برنامج أساسيات لينكس</p>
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
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">1 ديسمبر</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex justify-center items-start pt-[24px] overflow-hidden">
          <div className="relative w-[240px] shrink-0 h-[168px]">
            <Art name="shape-14" className="absolute left-[12px] top-[9px] text-action-primary opacity-[0.05]" />
            <div className="absolute left-[75px] w-[90.21px] top-[48px] h-[90.21px]">
              <div className="absolute left-[0px] w-[90.21px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4px] outline-solid -outline-offset-[4px] outline-tq-accent-default blur-[2px] opacity-[0.7]" />
              <Art name="x-58" className="absolute left-[16.61px] top-[15.49px] text-action-primary" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">لم يكتمل انضمامك هذه المرة</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            اكتمل العدد حسب نتيجة الاختبار. بياناتك محفوظة، وتقدر تسجّل مع الدفعة القادمة.
          </p>
          <Button
            v="primary-default-full-3"
            className="relative w-full min-h-[48px] shrink-0"
            t={['ذكّرني بالدفعة القادمة']}
            a={[
              [
                set('toast/title', 'بنذكّرك'),
                set('toast/body', 'يوصلك إشعار أول ما يفتح التسجيل.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
        </div>
      </div>
    </Screen>
  );
}
