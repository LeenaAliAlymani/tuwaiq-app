/** 07e-Login-EnableFaceID-Sheet — Figma 449:26080 */
import { Art, Screen, img } from '../ui';
import { go } from '../lib/actions';
import { MButton, MCheckbox, MDivider, MInput } from '../design-system/components';

export default function Screen07eLoginEnablefaceidSheet() {
  return (
    <Screen name="07e-login-enablefaceid-sheet" minHeight={793} className="bg-surface-canvas">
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
      <div className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.55]" />
      <div
        className="absolute inset-x-0 top-[calc(387.2px+var(--dt))] bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px]"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full h-[118px] shrink-0 backdrop-blur-[4px]" dir="ltr">
            <div
              className="absolute left-[calc(50%-46.81px)] w-[93.62px] top-[6.2px] h-[93.62px] bg-[#000000] rounded-[24.8px]"
              style={{ boxShadow: '0px 7.440000057220459px 45.88px 0px #00000038' }}
            />
            <Art name="face-id-symbol-43" className="absolute left-[calc(50%-21.7px)] top-[31.31px] text-[#87fa89]" />
          </div>
          <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">ادخل أسرع المرة الجاية</p>
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
            فعّل بصمة الوجه ليفتح رمز الحضور مباشرة عند البوابة، دون كلمة مرور.
          </p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-canvas rounded-[14px] overflow-hidden">
            <Art name="shield-18" className="relative text-text-success" />
            <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              بيانات وجهك تبقى على جهازك، ولا تصل إلى الأكاديمية.
            </p>
          </div>
          <MButton
            v="primary"
            className="relative w-full min-h-[48px] shrink-0"
            t={['تفعيل بصمة الوجه']}
            a={[[go('07d-login-faceid-scanning', 'fade')]]}
          />
          <MButton
            v="ghost"
            className="relative w-full min-h-[48px] shrink-0"
            t={['لاحقًا']}
            a={[[go('23-trainee-home-default', 'fade')]]}
          />
        </div>
      </div>
    </Screen>
  );
}
