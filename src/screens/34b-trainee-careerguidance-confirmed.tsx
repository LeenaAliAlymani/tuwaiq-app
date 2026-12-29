/** 34b-Trainee-CareerGuidance-Confirmed — Figma 260:6715 */
import { useBooking } from '../app/booking';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, open, set } from '../lib/actions';
import { Button } from '../design-system/components';

export default function Screen34bTraineeCareerguidanceConfirmed() {
  const booking = useBooking();
  return (
    <Screen name="34b-trainee-careerguidance-confirmed" minHeight={755} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] items-center pt-[24px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-[236px] h-[236px] shrink-0">
          <Art name="shape-236" className="absolute left-[0px] top-[0px] bottom-[0px] text-tq-accent-default" />
          <div className="absolute left-[34px] w-[168px] top-[34px] h-[168px] bg-tq-surface-accent-soft rounded-full" />
          <div className="absolute left-[44px] w-[148px] top-[44px] h-[148px]">
            <Art name="shape-35" className="absolute left-[13.45px] top-[5.05px]" />
            <Art name="logo-mark-5" className="absolute left-[45.41px] top-[25.23px] text-text-on-action" />
            <p className="absolute left-[23.55px] w-[100.91px] top-[68.95px] h-[30.27px] text-center text-[21.86px] font-semibold leading-[30.27px] text-text-on-action">
              طالب
            </p>
            <div className="absolute left-[23.55px] w-[87.45px] top-[107.64px] h-[30.27px] bg-surface-brand-strong rounded-[6.73px] overflow-hidden">
              <p className="absolute left-[1.68px] w-[70.64px] top-[1.68px] h-[26.91px] text-center text-[18.5px] font-semibold leading-[26.91px] text-text-on-action">
                معسكر
              </p>
            </div>
            <div className="absolute left-[94.18px] w-[40.36px] top-[102.59px] h-[40.36px] bg-surface-brand-soft rounded-full outline-[2.52px] outline-solid -outline-offset-[2.52px] outline-art-light-violet" />
            <Art name="award-24" className="absolute left-[102.59px] top-[111px] text-text-action" />
          </div>
          <div className="absolute left-[8px] w-[12px] top-[40px] h-[12px] bg-action-primary rounded-[2px]" />
          <div className="absolute left-[212px] w-[10px] top-[24px] h-[10px] bg-tq-accent-default rounded-[2px]" />
          <div className="absolute left-[222px] w-[12px] top-[150px] h-[12px] bg-action-primary rounded-[2px]" />
          <div className="absolute left-[2px] w-[10px] top-[168px] h-[10px] bg-tq-accent-default rounded-[2px]" />
          <div className="absolute left-[186px] w-[8px] top-[214px] h-[8px] bg-action-primary rounded-[2px]" />
          <div className="absolute left-[40px] w-[8px] top-[220px] h-[8px] bg-tq-accent-default rounded-[2px]" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[32px] text-text-primary">تم حجز جلستك</p>
          <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
            {booking.mode === 'عن بعد' ? 'نذكّرك قبلها بساعة، ويصلك الرابط في الإشعارات.' : 'نذكّرك قبلها بساعة.'}
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Art name="calendar-48" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">جلسة إرشاد مهني</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">30 دقيقة مع مرشد</p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الموعد</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">{booking.when}</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">طريقة الجلسة</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">{booking.mode}</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">موضوع الجلسة</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">{booking.topic}</p>
          </div>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-base">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إضافة إلى التقويم']}
          a={[[set('toast/title', 'أُضيف للتقويم'), set('toast/body', 'تلقاه في تقويم جهازك.'), open('00c-shared-toastoverlay', 'fade')]]}
        />
        <Button
          v="text-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['العودة إلى الرئيسية']}
          a={[[go('39-graduate-home-default', 'back')]]}
        />
      </div>
    </Screen>
  );
}
