/** 07d2-Login-FaceID-Success — Figma 598:29463 */
import { Art, After, Screen, Symbol, img } from '../ui';
import { go } from '../lib/actions';
import { MButton, MCheckbox, MDivider, MInput } from '../design-system/components';

export default function Screen07d2LoginFaceidSuccess() {
  return (
    <Screen name="07d2-login-faceid-success" minHeight={793} className="bg-surface-canvas">
      <After seconds={0.9} on={[go('23-trainee-home-default', 'fade')]} />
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
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
            نسيت كلمة المرور؟
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
          <MButton v="primary-2" className="relative flex-1 min-w-0 min-h-[56px]" t={['تسجيل الدخول']} />
          <Art name="modern-icon-button-outline" className="relative" />
        </div>
        <MDivider v="default" className="relative w-full h-[20px] shrink-0" t={['أو']} />
        <MButton v="secondary-2" className="relative w-full min-h-[48px] shrink-0" t={['المتابعة كزائر']} />
        <div className="relative w-full shrink-0 flex gap-[6px] justify-center items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">ليس لديك حساب؟</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">إنشاء حساب</p>
        </div>
      </div>
      <div className="absolute left-[calc(50%-201px)] w-[402px] top-0 h-[190px] backdrop-blur-[4px]" dir="ltr">
        <div
          className="absolute left-[126.5px] w-[151px] top-[10px] h-[151px] bg-[#000000] rounded-[40px]"
          style={{ boxShadow: '0px 12px 74px 0px #00000038' }}
        />
        <div className="absolute left-[166px] w-[70px] top-[51px] h-[70px] rounded-full outline-[4.5px] outline-solid -outline-offset-[4.5px] outline-[#87fa89]" />
        <span className="absolute left-[182px] w-[38px] top-[61px] h-[50px] grid place-items-center text-[#87fa89]">
          <Symbol name="check" size={45.36} />
        </span>
      </div>
    </Screen>
  );
}
