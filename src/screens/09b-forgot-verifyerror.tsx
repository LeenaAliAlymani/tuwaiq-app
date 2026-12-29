/** 09b-Forgot-VerifyError — Figma 449:26012 */
import { Screen } from '../ui';
import { go } from '../lib/actions';
import { MButton, MOTPCell, MTopBar } from '../design-system/components';

export default function Screen09bForgotVerifyerror() {
  return (
    <Screen name="09b-forgot-verifyerror" minHeight={385} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['نسيت كلمة المرور']}
        a={[[go('09a-forgot-verify', 'back')]]}
      />
      <div className="absolute inset-x-0 top-[calc(126px+var(--dt))] flex flex-col gap-[14px] items-start pr-[22px] pl-[22px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">أدخل رمز التحقق</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">{'أرسلنا رمزًا من '}</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">4</span>
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">{' أرقام إلى جوالك المنتهي بـ '}</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">3456.</span>
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-center items-start overflow-hidden">
          <MOTPCell v="error" className="relative w-[68px] shrink-0 min-h-[64px]" t={['1']} />
          <MOTPCell v="error" className="relative w-[68px] shrink-0 min-h-[64px]" t={['2']} />
          <MOTPCell v="error" className="relative w-[68px] shrink-0 min-h-[64px]" t={['8']} />
          <MOTPCell v="error" className="relative w-[68px] shrink-0 min-h-[64px]" t={['5']} />
        </div>
        <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-error">
          الرمز غير صحيح. تحقق منه أو اطلب رمزًا جديدًا.
        </p>
        <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-action">إعادة الإرسال</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <MButton v="primary" className="relative w-full min-h-[48px] shrink-0" t={['تأكيد']} a={[[go('09c-forgot-newpassword', 'fade')]]} />
      </div>
    </Screen>
  );
}
