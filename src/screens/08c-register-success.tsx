/** 08c-Register-Success — Figma 449:25973 */
import { say } from '../app/people';
import { Art, Screen } from '../ui';
import { open, set } from '../lib/actions';
import { MPixelButton } from '../design-system/components';

export default function Screen08cRegisterSuccess() {
  return (
    <Screen name="08c-register-success" minHeight={435} className="bg-surface-brand-soft">
      <Art name="modern-logo-pattern-celebrate" className="absolute left-[calc(50%-196.5px)] top-[calc(396px+var(--dt))]" />
      <div
        className="absolute left-[calc(50%-60px)] w-[120px] top-[calc(170px+var(--dt))] h-[120px] flex justify-center items-center bg-action-primary rounded-[32px] overflow-hidden"
        style={{ boxShadow: '-6px 6px 0px 0px #4ddbc7ff' }}
      >
        <Art name="check-56" className="relative text-text-on-action" />
      </div>
      <p className="absolute left-[calc(50%-106.5px)] w-[213px] top-[calc(320px+var(--dt))] h-[32px] text-center whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-action">
        {say('حسابك جاهز يا ديما')}
      </p>
      <p className="absolute left-[36.5px] right-[36.5px] top-[calc(364px+var(--dt))] h-[24px] text-center text-[16px] font-normal leading-[24px] text-text-secondary">
        ابدأ رحلتك، واختر أول معسكر أو برنامج يناسبك.
      </p>
      <MPixelButton
        v="default"
        className="absolute left-[26px] right-[22px] bottom-[calc(34px+var(--sab))] h-[52px]"
        t={['متابعة']}
        a={[[set('nav/faceid-from', 'register'), open('sheet-07e-login-enablefaceid-sheet', 'sheet')]]}
      />
    </Screen>
  );
}
