/** 07a-Login-Typing — Figma 449:25849 */
import { Art, Screen, DemoNote, Tap, img } from '../ui';
import { go } from '../lib/actions';
import { MButton, MCheckbox, MDivider, MIconButton, MInput } from '../design-system/components';

export default function Screen07aLoginTyping() {
  return (
    <Screen name="07a-login-typing" minHeight={793} className="bg-surface-canvas">
      <div
        className="absolute inset-x-0 top-0 h-[340px] bleed-media overflow-hidden"
        style={{ background: `url(${img('academy-campus')}) center / cover no-repeat` }}
      >
        <div
          className="absolute inset-x-0 top-[0px] bottom-[0px]"
          style={{ background: 'linear-gradient(180deg, #291a6b40 0%, #291a6bf2 100%)' }}
        />
      </div>
      <Art name="logo-horizontal" className="absolute right-[24px] top-[calc(72px+var(--dt))] text-text-on-action" />
      <p className="absolute right-[24px] w-[179px] top-[calc(202px+var(--dt))] h-[32px] text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-on-action">
        أهلًا بك في طويق
      </p>
      <p className="absolute right-[24px] w-[241px] top-[calc(240px+var(--dt))] h-[20px] text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-on-action">
        سجّل دخولك وكمّل رحلتك من حيث وقفت.
      </p>
      <div className="absolute inset-x-0 top-[calc(286px+var(--dt))] bottom-0 flex flex-col gap-[16px] items-start pt-[26px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] overflow-hidden">
        <MInput
          v="filled"
          className="relative w-full shrink-0"
          t={['رقم الهوية أو الإقامة أو البريد', '07|رقم الهوية أو الإقامة أو البريد', '1098765432', 'رقم الهوية أو الإقامة أو البريد']}
        />
        <MInput v="focus" className="relative w-full shrink-0" t={['كلمة المرور', '07|كلمة المرور', '••••••••••', 'كلمة المرور']} />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <MCheckbox v="on" className="relative w-[120px] shrink-0 min-h-[44px]" t={['تذكّرني']} />
          <Tap
            className="w-[114px] shrink-0 h-[44px] text-right flex flex-col justify-center text-[14px] font-semibold leading-[20px] text-text-action"
            on={[go('09-forgot-request', 'fade')]}
          >
            نسيت كلمة المرور؟
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
          <MButton
            v="primary"
            className="relative flex-1 min-w-0 min-h-[56px]"
            t={['تسجيل الدخول']}
            a={[[go('07b-login-loading', 'fade')]]}
          />
          <MIconButton v="outline" className="relative w-[56px] shrink-0 h-[56px]" a={[[go('07d-login-faceid-scanning', 'fade')]]} />
        </div>
        <MDivider v="default" className="relative w-full h-[20px] shrink-0" t={['أو']} />
        <MButton
          v="secondary"
          className="relative w-full min-h-[48px] shrink-0"
          t={['المتابعة كزائر']}
          a={[[go('00b-shared-loading', 'fade')]]}
        />
        <Tap
          className="relative w-full min-h-[44px] shrink-0 flex gap-[6px] justify-center items-center overflow-hidden"
          on={[go('08-register-details', 'fade')]}
        >
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">ليس لديك حساب؟</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">إنشاء حساب</p>
        </Tap>
      </div>
      <DemoNote />
    </Screen>
  );
}
