/** 34-Trainee-CareerGuidance-Booking — Figma 167:2550 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { change, go } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen34TraineeCareerguidanceBooking() {
  return (
    <Screen name="34-trainee-careerguidance-booking" minHeight={750} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['الإرشاد المهني']}
        a={[[go('39-graduate-home-default', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">احجز جلستك</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            30 دقيقة مع مرشد لمراجعة سيرتك وخطوتك التالية.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">موضوع الجلسة</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <Swap
              id={'34-trainee-careerguidance-booking/167:2498'}
              set="filter-chip"
              init="State=Selected"
              t={{ label: 'السيرة الذاتية' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Default')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                on={[change('filter-chip', 'State=Default')]}
              >
                <Art name="check-2" className="relative text-text-on-action" />
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                  السيرة الذاتية
                </p>
              </Tap>
            </Swap>
            <Swap
              id={'34-trainee-careerguidance-booking/167:2502'}
              set="filter-chip"
              init="State=Default"
              t={{ label: 'المقابلة' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">المقابلة</p>
              </Tap>
            </Swap>
            <Swap
              id={'34-trainee-careerguidance-booking/167:2504'}
              set="filter-chip"
              init="State=Default"
              t={{ label: 'أخرى' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">أخرى</p>
              </Tap>
            </Swap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">اليوم</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 min-h-[64px] flex flex-col justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-secondary">الاثنين</p>
              <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">21</p>
            </div>
            <div className="relative flex-1 min-w-0 min-h-[64px] flex flex-col justify-center items-center bg-action-primary rounded-[12px]">
              <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-on-action">الثلاثاء</p>
              <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-on-action">22</p>
            </div>
            <div className="relative flex-1 min-w-0 min-h-[64px] flex flex-col justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-secondary">الأربعاء</p>
              <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">23</p>
            </div>
            <div className="relative flex-1 min-w-0 min-h-[64px] flex flex-col justify-center items-center bg-surface-disabled rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-surface-disabled">
              <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-secondary line-through">الخميس</p>
              <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-secondary line-through">24</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الوقت</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">10:00 ص</p>
            </div>
            <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-[12px]">
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">11:30 ص</p>
            </div>
            <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-surface-disabled rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-surface-disabled">
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary line-through">
                2:00 م
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">طريقة الجلسة</p>
          <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full">
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">حضوري</p>
            </div>
            <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-full">
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">عن بعد</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            الثلاثاء 22 ديسمبر، 11:30 ص
          </p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            جلسة عن بعد. يصلك الرابط قبلها بساعة.
          </p>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['تأكيد الحجز']}
          a={[[go('34b-trainee-careerguidance-confirmed', 'forward')]]}
        />
      </div>
    </Screen>
  );
}
