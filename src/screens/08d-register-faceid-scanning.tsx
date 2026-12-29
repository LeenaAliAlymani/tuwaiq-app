/** 08d-Register-FaceID-Scanning — Figma 950:38140 */
import { Art, After, Screen } from '../ui';
import { go } from '../lib/actions';

export default function Screen08dRegisterFaceidScanning() {
  return (
    <Screen name="08d-register-faceid-scanning" minHeight={369} className="bg-surface-brand-soft">
      <After seconds={1.8} on={[go('08e-register-faceid-success', 'fade')]} />
      <Art name="modern-logo-pattern-celebrate" className="absolute left-[calc(50%-196.5px)] top-[calc(396px+var(--dt))]" />
      <div className="absolute left-[calc(50%-201px)] w-[402px] top-[calc(150px+var(--dt))] h-[190px] backdrop-blur-[4px]" dir="ltr">
        <div
          className="absolute left-[126px] w-[151px] top-[10px] h-[151px] bg-[#000000] rounded-[40px]"
          style={{ boxShadow: '0px 12px 74px 0px #00000038' }}
        />
        <Art name="face-id-symbol" className="absolute left-[166.5px] top-[50.5px] text-[#87fa89]" />
      </div>
      <p className="absolute left-[calc(50%-83px)] w-[166px] top-[calc(340px+var(--dt))] h-[32px] text-center whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-action">
        جارٍ مسح وجهك
      </p>
      <p className="absolute left-[37px] right-[36px] top-[calc(384px+var(--dt))] h-[24px] text-center text-[16px] font-normal leading-[24px] text-text-secondary">
        انظر إلى الجوال حتى يكتمل المسح.
      </p>
    </Screen>
  );
}
