/** 09-Forgot-Request — Figma 449:25981 */
import { Screen, Tap } from '../ui';
import { go } from '../lib/actions';
import { MButton, MInput, MTopBar } from '../design-system/components';

export default function Screen09ForgotRequest() {
  return (
    <Screen name="09-forgot-request" minHeight={367} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['نسيت كلمة المرور']}
        a={[[go('07-login-default', 'back')]]}
      />
      <div className="absolute inset-x-0 top-[calc(126px+var(--dt))] flex flex-col gap-[14px] items-start pr-[22px] pl-[22px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">استعد حسابك</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            أدخل رقم الهوية أو الإقامة أو بريدك، ونرسل لك رمز التحقق.
          </p>
        </div>
        <MInput
          v="filled-2"
          className="relative w-full shrink-0"
          t={['رقم الهوية أو الإقامة أو البريد', '09|رقم الهوية أو الإقامة أو البريد', '1098765432', 'رقم الهوية أو الإقامة أو البريد']}
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <MButton
          v="primary"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إرسال رمز التحقق']}
          a={[[go('09a-forgot-verify', 'fade')]]}
        />
        <Tap
          className="relative min-h-[44px] shrink-0 flex gap-[6px] justify-end items-center overflow-hidden"
          on={[go('07-login-default', 'fade')]}
        >
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">تذكرتها؟</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">تسجيل الدخول</p>
        </Tap>
      </div>
    </Screen>
  );
}
