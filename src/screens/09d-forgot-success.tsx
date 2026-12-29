/** 09d-Forgot-Success — Figma 449:26043 */
import { Art, Screen } from '../ui';
import { go } from '../lib/actions';
import { MPixelButton } from '../design-system/components';

export default function Screen09dForgotSuccess() {
  return (
    <Screen name="09d-forgot-success" minHeight={435} className="bg-surface-brand-soft">
      <Art name="modern-logo-pattern-celebrate" className="absolute left-[calc(50%-196.5px)] top-[calc(396px+var(--dt))]" />
      <div
        className="absolute left-[calc(50%-60px)] w-[120px] top-[calc(170px+var(--dt))] h-[120px] flex justify-center items-center bg-action-primary rounded-[32px] overflow-hidden"
        style={{ boxShadow: '-6px 6px 0px 0px #4ddbc7ff' }}
      >
        <Art name="check-56" className="relative text-text-on-action" />
      </div>
      <p className="absolute left-[calc(50%-94.5px)] w-[189px] top-[calc(320px+var(--dt))] h-[32px] text-center whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-action">
        تغيّرت كلمة المرور
      </p>
      <p className="absolute left-[36.5px] right-[36.5px] top-[calc(364px+var(--dt))] h-[24px] text-center text-[16px] font-normal leading-[24px] text-text-secondary">
        سجّل دخولك بكلمة المرور الجديدة.
      </p>
      <MPixelButton
        v="default"
        className="absolute left-[26px] right-[22px] bottom-[calc(34px+var(--sab))] h-[52px]"
        t={['تسجيل الدخول']}
        a={[[go('07-login-default', 'fade')]]}
      />
    </Screen>
  );
}
