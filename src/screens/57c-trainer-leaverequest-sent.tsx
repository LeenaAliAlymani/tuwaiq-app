/** 57c-Trainer-LeaveRequest-Sent — Figma 524:27625 */
import { PendingLeave } from '../ui/LeaveRequest';
import { Art, After, Screen, StatusBarSpace, Tap } from '../ui';
import { go } from '../lib/actions';
import { Button, ConfirmationToast, SectionHeader, StatusTag } from '../design-system/components';

export default function Screen57cTrainerLeaverequestSent() {
  return (
    <Screen name="57c-trainer-leaverequest-sent" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <After seconds={3} on={[go('57-trainer-leaverequest-tracking', 'fade')]} />
      <Art name="pixel-wave" className="absolute left-[-60px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center overflow-hidden"
            on={[go('57-trainer-leaverequest-tracking', 'back')]}
            label="رجوع"
          >
            <Art name="chevron-right-24" className="relative text-text-primary" />
          </Tap>
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">طلباتي</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[go('57b-trainer-leaverequest-new', 'forward')]}
            label="إضافة"
          >
            <Art name="plus-24" className="relative text-text-primary" />
          </Tap>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <PendingLeave />
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['طلبات سابقة']} />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">استئذان ساعتين</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الثلاثاء 1 ديسمبر</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['مقبول']} />
          </div>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">إجازة اعتيادية</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الأحد 15 نوفمبر</p>
            </div>
            <StatusTag v="error" className="relative shrink-0 h-[24px]" t={['مرفوض']} />
          </div>
        </div>
        <Button
          v="primary-default-full-6"
          className="relative w-full min-h-[48px] shrink-0"
          t={['طلب إجازة جديد']}
          a={[[go('57b-trainer-leaverequest-new', 'back')]]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <ConfirmationToast
        v="default"
        className="absolute left-[20px] right-[20px] top-[calc(62px+var(--dt))] min-h-[60px]"
        t={['أُرسل طلب الإجازة', 'تقدر تتابع مراحله من هنا.']}
      />
    </Screen>
  );
}
