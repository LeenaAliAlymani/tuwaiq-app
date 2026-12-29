/** 15c-Shared-Exhibition-Ticket — Figma 619:29168 */
import { Art, After, Screen, Swap, Tap, Value } from '../ui';
import { change, go } from '../lib/actions';

export default function Screen15cSharedExhibitionTicket() {
  return (
    <Screen name="15c-shared-exhibition-ticket" minHeight={773} className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-1px] top-[calc(70px+var(--dt))] text-art-sky" />
      <Art name="pixel-wave" className="absolute right-[-79px] bottom-[calc(144px+var(--sab))] text-art-sky" />
      <Art name="pixel-wave" className="absolute left-[-40px] bottom-[calc(184px+var(--sab))] text-art-sky" />
      <Art name="shape-16" className="absolute left-[112px] top-[calc(-10px+var(--dt))] text-art-ridge-far" />
      <Art name="shape-17" className="absolute right-[112px] top-[calc(-10px+var(--dt))] text-art-ridge-mid" />
      <div className="absolute right-[76px] w-[161px] top-[calc(63px+var(--dt))] min-h-[46px] flex justify-center items-center pr-[18px] pl-[18px] bg-surface-card rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">تذكرة المعرض</p>
      </div>
      <div className="absolute right-[18px] w-[46px] top-[calc(63px+var(--dt))] flex justify-start items-center bg-surface-card rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[go('15b-shared-exhibition-details', 'back')]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
      </div>
      <div
        className="absolute left-[16px] right-[16px] top-[calc(172px+var(--dt))] h-[640px] bg-surface-sheet rounded-[32px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
        style={{ boxShadow: '0px 8px 24px 0px #2a1c6b1a' }}
      >
        <div className="absolute left-[calc(50%-28px)] w-[56px] top-[14px] h-[12px] bg-art-ridge-front rounded-full" />
        <div className="absolute left-[40px] right-[40px] top-[456.4px] flex flex-col gap-[2px] items-center">
          <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[32px] text-text-primary">
            <Value of="user/name" />
          </p>
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
            معرض سيف، الأحد 24 يناير، الرياض
          </p>
          <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-secondary">رقم التذكرة SF-1207</p>
        </div>
        <div className="absolute left-[calc(50%-62px)] w-[124px] top-[576.4px] flex gap-[8px] justify-start items-center pt-[8px] pb-[8px] pr-[14px] pl-[14px] bg-surface-success rounded-[12px]">
          <Art name="circle-check-20" className="relative text-text-success" />
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-success">تم تسجيلك</p>
        </div>
        <Swap
          id={'15c-shared-exhibition-ticket/619:29188'}
          scale={[288, 288, 1.1, 1.1]}
          set="code-glow"
          init="Step=1"
          className="absolute left-[calc(50%-158.4px)] w-[316.8px] top-[52px] h-[316.8px]"
        >
          <div className="absolute left-[calc(50%-158.4px)] w-[316.8px] top-[52px] h-[316.8px] bg-art-qr-panel rounded-[30.8px] overflow-hidden">
            <After seconds={0} on={[change('code-glow', 'Step=2')]} />
            <div className="absolute left-[267.3px] w-[11px] top-[13.2px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[246.5px] w-[11px] top-[13.2px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.23]" />
            <div className="absolute left-[225.7px] w-[11px] top-[13.2px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.28]" />
            <div className="absolute left-[204.9px] w-[11px] top-[13.2px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.32]" />
            <div className="absolute left-[184.1px] w-[11px] top-[13.2px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.37]" />
            <div className="absolute left-[163.3px] w-[11px] top-[13.2px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.41]" />
            <div className="absolute left-[142.5px] w-[11px] top-[13.2px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.46]" />
            <div className="absolute left-[121.7px] w-[11px] top-[13.2px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.5]" />
            <div className="absolute left-[100.9px] w-[11px] top-[13.2px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.55]" />
            <div className="absolute left-[80.1px] w-[11px] top-[13.2px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.6]" />
            <div className="absolute left-[59.3px] w-[11px] top-[13.2px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.64]" />
            <div className="absolute left-[38.5px] w-[11px] top-[13.2px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.69]" />
            <div className="absolute left-[13.2px] w-[11px] top-[38.5px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.73]" />
            <div className="absolute left-[13.2px] w-[11px] top-[59.3px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.77]" />
            <div className="absolute left-[13.2px] w-[11px] top-[80.1px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.82]" />
            <div className="absolute left-[13.2px] w-[11px] top-[100.9px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.87]" />
            <div className="absolute left-[13.2px] w-[11px] top-[121.7px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.91]" />
            <div className="absolute left-[13.2px] w-[11px] top-[142.5px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.95]" />
            <div className="absolute left-[13.2px] w-[11px] top-[163.3px] h-[11px] bg-art-light-violet rounded-[2.75px]" />
            <div className="absolute left-[13.2px] w-[11px] top-[184.1px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[13.2px] w-[11px] top-[204.9px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[13.2px] w-[11px] top-[225.7px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[13.2px] w-[11px] top-[246.5px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[13.2px] w-[11px] top-[267.3px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[38.5px] w-[11px] top-[292.6px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[59.3px] w-[11px] top-[292.6px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[80.1px] w-[11px] top-[292.6px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[100.9px] w-[11px] top-[292.6px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[121.7px] w-[11px] top-[292.6px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[142.5px] w-[11px] top-[292.6px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[163.3px] w-[11px] top-[292.6px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[184.1px] w-[11px] top-[292.6px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[204.9px] w-[11px] top-[292.6px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[225.7px] w-[11px] top-[292.6px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[246.5px] w-[11px] top-[292.6px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[267.3px] w-[11px] top-[292.6px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[267.3px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[246.5px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[225.7px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[204.9px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[184.1px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[163.3px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[142.5px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[121.7px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[100.9px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[80.1px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[59.3px] h-[11px] bg-art-light-violet rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[292.6px] w-[11px] top-[38.5px] h-[11px] bg-art-light-mint rounded-[2.75px] opacity-[0.2]" />
            <div className="absolute left-[35.2px] w-[246.4px] top-[35.2px] h-[246.4px] bg-art-qr-tile rounded-[19.8px]" />
          </div>
        </Swap>
        <Swap
          id={'15c-shared-exhibition-ticket/619:29189'}
          scale={[300, 324, 1.1, 1.1]}
          set="rotating-code"
          init="Code=A, Time=30"
          className="absolute left-[calc(50%-165px)] w-[330px] top-[60px] h-[356.4px]"
        >
          <div className="absolute left-[calc(50%-165px)] w-[330px] top-[60px] h-[356.4px]">
            <After seconds={0.01} on={[change('rotating-code', 'Code=A, Time=20')]} />
            <Art name="shape-218" className="absolute left-[56.1px] top-[40.7px] text-text-primary" />
            <p className="absolute left-[11px] w-[308px] top-[317.9px] h-[22px] text-center text-[15.4px] font-normal leading-[22px] text-text-secondary">
              يتغيّر الرمز تلقائيًا كل 30 ثانية
            </p>
            <div className="absolute left-[55px] w-[220px] top-[347.6px] h-[6.6px] bg-art-sun rounded-full opacity-[0.5]" />
            <div className="absolute left-[55px] w-[220px] top-[347.6px] h-[6.6px] bg-text-on-inverse rounded-full" />
          </div>
        </Swap>
      </div>
    </Screen>
  );
}
