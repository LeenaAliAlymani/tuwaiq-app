/** 63j-Profile-Appointments — Figma 650:30921 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, when, ref, eq } from '../lib/actions';
import { SectionHeader, TopBar } from '../design-system/components';

export default function Screen63jProfileAppointments() {
  return (
    <Screen name="63j-profile-appointments" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['المواعيد']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'back')]],
              [true, [go('63-shared-profile-roleswitcher', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['مواعيدك القادمة في ديسمبر']} />
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <div className="relative w-[64px] shrink-0 min-h-[64px] flex flex-col justify-center items-center rounded-[12px]">
              <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">22</p>
              <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">الثلاثاء</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">جلسة إرشاد مهني</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">11:30 ص، عن بُعد</p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <div className="relative w-[64px] shrink-0 min-h-[64px] flex flex-col justify-center items-center rounded-[12px]">
              <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">31</p>
              <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">الخميس</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">العرض النهائي للمعسكر</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">9:00 ص، القاعة 3</p>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
