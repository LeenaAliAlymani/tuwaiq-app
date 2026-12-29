/** 57-Trainer-LeaveRequest-Tracking — Figma 169:4021 */
import { useVar } from '../lib/store';
import { PendingLeave } from '../ui/LeaveRequest';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, when, ref, eq } from '../lib/actions';
import { Button, SectionHeader, StatusTag, TrackerStep } from '../design-system/components';

export default function Screen57TrainerLeaverequestTracking() {
  const sent = useVar('leave/sent') === true;
  return (
    <Screen name="57-trainer-leaverequest-tracking" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-60px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center overflow-hidden"
            on={[
              when([eq(ref('nav/leave-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
              when([eq(ref('nav/leave-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
              when([eq(ref('nav/leave-from'), 'trainee'), [go('63a-trainee-profile-star', 'back')]], [true, []]),
              when([eq(ref('nav/leave-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
            ]}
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
        {sent && <PendingLeave />}
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">إجازة اعتيادية</p>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['مقبول']} />
          </div>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            الخميس 24 ديسمبر، يوم واحد
          </p>
          <div className="relative w-full shrink-0 flex flex-col items-start pt-[12px]">
            <TrackerStep v="done-no" className="relative w-full shrink-0" t={['أرسلت الطلب', 'الأربعاء 16 ديسمبر، 11:20 ص']} />
            <TrackerStep v="done-no" className="relative w-full shrink-0" t={['مراجعة المشرف', 'الخميس 17 ديسمبر، 9:05 ص']} />
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
              <div className="relative w-[32px] shrink-0 self-stretch flex flex-col gap-[4px] items-center">
                <div className="relative w-[32px] h-[32px] shrink-0 flex justify-center items-center bg-action-primary rounded-full">
                  <div className="relative w-[12px] shrink-0 h-[12px] bg-text-on-action rounded-full" />
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[4px] pb-[20px]">
                <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">قُبل الطلب</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  اليوم، 8:40 ص. وصلك إشعار بالقرار.
                </p>
              </div>
            </div>
          </div>
        </div>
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
    </Screen>
  );
}
