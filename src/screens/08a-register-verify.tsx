/** 08a-Register-Verify — Figma 449:25935 */
import { Screen, Swap, Tap, Value } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { MTopBar } from '../design-system/components';

export default function Screen08aRegisterVerify() {
  return (
    <Screen name="08a-register-verify" minHeight={419} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['تأكيد الجوال']}
        a={[[go('08-register-details', 'back')]]}
      />
      <div className="absolute inset-x-0 top-[calc(126px+var(--dt))] flex flex-col gap-[14px] items-start pr-[22px] pl-[22px] overflow-hidden">
        <div className="relative w-full h-[6px] shrink-0 flex gap-[6px] justify-end items-center">
          <div className="relative flex-1 min-w-0 h-[6px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[6px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[6px] bg-surface-disabled rounded-full" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">الخطوة 2 من 3</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">أدخل رمز التحقق</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">{'أرسلنا رمزًا من '}</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">4</span>
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">{' أرقام إلى جوالك المنتهي بـ '}</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">3456.</span>
          </p>
        </div>
        <div className="relative w-[10px] h-[8px] shrink-0 overflow-hidden" />
        <Tap
          className="relative w-full shrink-0 flex gap-[12px] justify-center items-start overflow-hidden"
          on={[
            set('register/code-1', '5'),
            set('register/code-2', '8'),
            set('register/code-3', '2'),
            set('register/code-4', '4'),
            set('register/confirm-button', 'Primary'),
          ]}
        >
          <div className="relative w-[68px] shrink-0 min-h-[64px] flex justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="shrink-0 text-left whitespace-nowrap text-[20px] font-semibold leading-[28px] text-text-primary">
              <Value of="register/code-4" />
            </p>
          </div>
          <div className="relative w-[68px] shrink-0 min-h-[64px] flex justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="shrink-0 text-left whitespace-nowrap text-[20px] font-semibold leading-[28px] text-text-primary">
              <Value of="register/code-3" />
            </p>
          </div>
          <div className="relative w-[68px] shrink-0 min-h-[64px] flex justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="shrink-0 text-left whitespace-nowrap text-[20px] font-semibold leading-[28px] text-text-primary">
              <Value of="register/code-2" />
            </p>
          </div>
          <div className="relative w-[68px] shrink-0 min-h-[64px] flex justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="shrink-0 text-left whitespace-nowrap text-[20px] font-semibold leading-[28px] text-text-primary">
              <Value of="register/code-1" />
            </p>
          </div>
        </Tap>
        <div className="relative w-full shrink-0 flex gap-[6px] justify-center items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">ما وصلك الرمز؟</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
            <span className="text-[14px] font-semibold leading-[20px] text-text-secondary">{'إعادة الإرسال بعد '}</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">0:45</span>
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <Swap
          id={'08a-register-verify/449:25954'}
          set="modern-button"
          init="Type=Disabled"
          bind={{ Type: 'register/confirm-button' }}
          t={{ النص: 'تأكيد' }}
          className="relative w-full min-h-[48px] shrink-0"
          on={[when([eq(ref('register/confirm-button'), 'Primary'), [go('08b-register-password', 'fade')]], [true, []])]}
        >
          <Tap
            className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center bg-surface-disabled rounded-[16px]"
            on={[when([eq(ref('register/confirm-button'), 'Primary'), [go('08b-register-password', 'fade')]], [true, []])]}
          >
            <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">تأكيد</p>
          </Tap>
        </Swap>
      </div>
    </Screen>
  );
}
