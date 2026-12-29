/** 09a-Forgot-Verify — Figma 449:25994 */
import { Art, Screen } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { MButton, MOTPCell, MTopBar } from '../design-system/components';

export default function Screen09aForgotVerify() {
  return (
    <Screen name="09a-forgot-verify" minHeight={425} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['نسيت كلمة المرور']}
        a={[[go('09-forgot-request', 'back')]]}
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
        <div className="relative w-full min-h-[60px] shrink-0 flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-surface-success rounded-[16px]">
          <Art name="circle-check" className="relative" />
          <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-success">
              تم إرسال الرمز
            </p>
            <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
              تحقق من رسائل جوالك.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-center items-start overflow-hidden">
          <MOTPCell v="filled" className="relative w-[68px] shrink-0 min-h-[64px]" t={['4']} />
          <MOTPCell v="filled" className="relative w-[68px] shrink-0 min-h-[64px]" t={['2']} />
          <MOTPCell v="filled" className="relative w-[68px] shrink-0 min-h-[64px]" t={['8']} />
          <MOTPCell v="filled" className="relative w-[68px] shrink-0 min-h-[64px]" t={['5']} />
        </div>
        <div className="relative w-full shrink-0 flex gap-[6px] justify-center items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">ما وصلك الرمز؟</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
            <span className="text-[14px] font-semibold leading-[20px] text-text-secondary">{'إعادة الإرسال بعد '}</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">0:45</span>
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <MButton
          v="primary"
          className="relative w-full min-h-[48px] shrink-0"
          t={['تأكيد']}
          a={[
            [
              when(
                [eq(ref('forgot/attempt'), 'first'), [set('forgot/attempt', 'next'), go('09b-forgot-verifyerror', 'fade')]],
                [true, [go('09c-forgot-newpassword', 'fade')]],
              ),
            ],
          ]}
        />
      </div>
    </Screen>
  );
}
