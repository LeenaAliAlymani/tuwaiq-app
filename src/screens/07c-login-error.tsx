/** 07c-Login-Error — Figma 449:25893 */
import { Art, Screen, Tap, TextField, img } from '../ui';
import { go } from '../lib/actions';
import { MButton, MCheckbox, MDivider, MIconButton } from '../design-system/components';

export default function Screen07cLoginError() {
  return (
    <Screen name="07c-login-error" minHeight={793} className="bg-surface-canvas">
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
      <div className="absolute inset-x-0 top-[calc(286px+var(--dt))] bottom-0 flex flex-col gap-[14px] items-start pt-[26px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] overflow-hidden">
        <div className="relative w-full min-h-[60px] shrink-0 flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[14px] pl-[14px] bg-surface-error rounded-[16px]">
          <Art name="alert-32" className="relative" />
          <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-error">
              لم نتمكن من تسجيل دخولك
            </p>
            <p className="wide-row shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
              البيانات غير صحيحة. حاول مجددًا أو استعد كلمة المرور.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-error">
            رقم الهوية أو الإقامة أو البريد
          </p>
          <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-status-alert overflow-hidden">
            <Art name="users-20" className="relative text-status-alert" />
            <TextField
              id={'07|رقم الهوية أو الإقامة أو البريد'}
              value={'1098765432'}
              label={'رقم الهوية أو الإقامة أو البريد'}
              className="text-right font-plex text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-error">كلمة المرور</p>
          <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-status-alert overflow-hidden">
            <Art name="eye" className="relative text-status-alert" />
            <TextField
              id={'07|كلمة المرور'}
              value={'••••••••••'}
              label={'كلمة المرور'}
              className="text-right text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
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
    </Screen>
  );
}
