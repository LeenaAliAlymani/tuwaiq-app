/** 57b-Trainer-LeaveRequest-New — Figma 524:27516 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { change, go } from '../lib/actions';
import { Button, Input, TopBar } from '../design-system/components';

export default function Screen57bTrainerLeaverequestNew() {
  return (
    <Screen name="57b-trainer-leaverequest-new" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['طلب إجازة']}
        a={[[go('57-trainer-leaverequest-tracking', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نوع الإجازة</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <Swap
              id={'57b-trainer-leaverequest-new/524:27610'}
              set="filter-chip"
              init="State=Selected"
              t={{ label: 'اعتيادية' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Default')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                on={[change('filter-chip', 'State=Default')]}
              >
                <Art name="check-2" className="relative text-text-on-action" />
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                  اعتيادية
                </p>
              </Tap>
            </Swap>
            <Swap
              id={'57b-trainer-leaverequest-new/524:27607'}
              set="filter-chip"
              init="State=Default"
              t={{ label: 'مرضية' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">مرضية</p>
              </Tap>
            </Swap>
            <Swap
              id={'57b-trainer-leaverequest-new/524:27604'}
              set="filter-chip"
              init="State=Default"
              t={{ label: 'استئذان ساعتين' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                  استئذان ساعتين
                </p>
              </Tap>
            </Swap>
          </div>
        </div>
        <Input
          v="filled-3"
          className="relative w-full shrink-0"
          t={['من تاريخ', '57|من تاريخ|الخميس 31 ديسمبر', 'الخميس 31 ديسمبر', 'من تاريخ']}
        />
        <Input
          v="filled-3"
          className="relative w-full shrink-0"
          t={['إلى تاريخ', '57|إلى تاريخ|الخميس 31 ديسمبر', 'الخميس 31 ديسمبر', 'إلى تاريخ']}
        />
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">سبب الإجازة</p>
          <div className="relative w-full min-h-[76px] shrink-0 flex flex-col items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              موعد عائلي، وتم التنسيق مع المدربة سارة لتغطية الجلسة.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">مرفق (اختياري)</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center pt-[12px] pb-[12px] pr-[20px] pl-[20px] bg-surface-sheet rounded-[16px] outline-[1px] outline-dashed -outline-offset-[1px] outline-border-strong">
            <Art name="upload" className="relative text-icon-default" />
            <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">أضف ملفًا أو صورة</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
              صورة أو PDF، حتى 50 ميجابايت
            </p>
          </div>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Button
            v="primary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['إرسال الطلب']}
            a={[[go('57c-trainer-leaverequest-sent', 'back')]]}
          />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['إلغاء']}
            a={[[go('57-trainer-leaverequest-tracking', 'forward')]]}
          />
        </div>
      </div>
    </Screen>
  );
}
