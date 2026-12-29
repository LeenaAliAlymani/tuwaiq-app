/** 08e-Register-FaceID-Success — Figma 950:38204 */
import { Art, After, Screen, Symbol } from '../ui';
import { go } from '../lib/actions';

export default function Screen08eRegisterFaceidSuccess() {
  return (
    <Screen name="08e-register-faceid-success" minHeight={369} className="bg-surface-brand-soft">
      <After seconds={1.4} on={[go('05-firstlaunch-interests-selected', 'fade')]} />
      <Art name="modern-logo-pattern-celebrate" className="absolute left-[calc(50%-196.5px)] top-[calc(396px+var(--dt))]" />
      <div className="absolute left-[calc(50%-201px)] w-[402px] top-[calc(150px+var(--dt))] h-[190px] backdrop-blur-[4px]" dir="ltr">
        <div
          className="absolute left-[126.5px] w-[151px] top-[10px] h-[151px] bg-[#000000] rounded-[40px]"
          style={{ boxShadow: '0px 12px 74px 0px #00000038' }}
        />
        <div className="absolute left-[166px] w-[70px] top-[51px] h-[70px] rounded-full outline-[4.5px] outline-solid -outline-offset-[4.5px] outline-[#87fa89]" />
        <span className="absolute left-[182px] w-[38px] top-[61px] h-[50px] grid place-items-center text-[#87fa89]">
          <Symbol name="check" size={45.36} />
        </span>
      </div>
      <p className="absolute left-[calc(50%-111px)] w-[222px] top-[calc(340px+var(--dt))] h-[32px] text-center whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-action">
        تم تفعيل بصمة الوجه
      </p>
      <p className="absolute left-[37px] right-[36px] top-[calc(384px+var(--dt))] h-[24px] text-center text-[16px] font-normal leading-[24px] text-text-secondary">
        المرة الجاية تدخل بوجهك، دون كلمة مرور.
      </p>
    </Screen>
  );
}
