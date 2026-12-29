/** 09c-Forgot-NewPassword — Figma 449:26028 */
import { Screen } from '../ui';
import { go } from '../lib/actions';
import { MButton, MInput, MPasswordRule, MTopBar } from '../design-system/components';

export default function Screen09cForgotNewpassword() {
  return (
    <Screen name="09c-forgot-newpassword" minHeight={537} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['كلمة مرور جديدة']}
        a={[[go('09a-forgot-verify', 'back')]]}
      />
      <div className="absolute inset-x-0 top-[calc(126px+var(--dt))] flex flex-col gap-[14px] items-start pr-[22px] pl-[22px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">
            اختر كلمة مرور جديدة
          </p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">لا تستخدم كلمة مرور سابقة</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">.</span>
          </p>
        </div>
        <MInput
          v="filled-3"
          className="relative w-full shrink-0"
          t={['كلمة المرور الجديدة', '09|كلمة المرور الجديدة', '••••••••••', 'كلمة المرور الجديدة']}
        />
        <MInput
          v="filled-3"
          className="relative w-full shrink-0"
          t={['تأكيد كلمة المرور', '09|تأكيد كلمة المرور', '••••••••••', 'تأكيد كلمة المرور']}
        />
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pb-[14px] pr-[4px] pl-[14px] rounded-[16px] overflow-hidden">
          <MPasswordRule v="met" className="relative shrink-0" t={['8 أحرف على الأقل']} />
          <MPasswordRule v="met" className="relative shrink-0" t={['رقم واحد على الأقل']} />
          <MPasswordRule v="met" className="relative shrink-0" t={['حرف كبير وحرف صغير']} />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <MButton
          v="primary"
          className="relative w-full min-h-[48px] shrink-0"
          t={['حفظ كلمة المرور']}
          a={[[go('09d-forgot-success', 'fade')]]}
        />
      </div>
    </Screen>
  );
}
