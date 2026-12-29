/** 56d-Trainer-SessionTimer-Running — Figma 524:27957 */
import { Art, After, Screen, StatusBarSpace, Swap, Tap, Value } from '../ui';
import { change, go, ref, set, when, eq, sub, lt } from '../lib/actions';
import { ConfirmationToast, TopBar } from '../design-system/components';

export default function Screen56dTrainerSessiontimerRunning() {
  return (
    <Screen name="56d-trainer-sessiontimer-running" minHeight={652} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-40px] bottom-[calc(116px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-20px] top-[calc(44px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['مؤقت الجلسة']}
        a={[[go('56-trainer-sessiontimer-ready-assumption', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] items-center pt-[72px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-[272px] h-[272px] shrink-0">
          <div className="absolute left-[0px] w-[272px] top-[0px] bottom-[0px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default" />
          <div
            className="absolute left-[12px] w-[248px] top-[12px] h-[248px]"
            style={{
              background: 'conic-gradient(from 0deg, var(--action-primary) 0%, var(--art-ridge-mid) 75%, var(--art-ridge-far) 100%)',
              clipPath:
                'path(evenodd, "M248 124 C248 192.48 192.48 248 124 248 C55.52 248 0 192.48 0 124 C0 55.52 55.52 0 124 0 C192.48 0 248 55.52 248 124 Z M13.64 124 C13.64 184.95 63.05 234.36 124 234.36 C184.95 234.36 234.36 184.95 234.36 124 C234.36 63.05 184.95 13.64 124 13.64 C63.05 13.64 13.64 63.05 13.64 124 Z")',
            }}
          />
          <div className="absolute left-[178.93px] w-[24px] top-[20.7px] h-[24px] bg-text-on-action rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
          <div className="absolute left-[84px] w-[104px] top-[80px] flex flex-col gap-[4px] items-center overflow-hidden">
            <div className="relative shrink-0 flex justify-center items-center overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[40px] font-bold leading-[48px] text-text-primary">
                <Value of="timer/left-ones" />
              </p>
              <p className="shrink-0 text-right whitespace-nowrap text-[40px] font-bold leading-[48px] text-text-primary">
                <Value of="timer/left-tens" />
              </p>
              <p className="shrink-0 text-right whitespace-nowrap text-[40px] font-bold leading-[48px] text-text-primary">:</p>
              <p className="shrink-0 text-right whitespace-nowrap text-[40px] font-bold leading-[48px] text-text-primary">
                <Value of="timer/left-min" />
              </p>
            </div>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">باقي</p>
            <div className="relative shrink-0 flex justify-start items-center pt-[8px] pb-[8px] pr-[20px] pl-[20px] bg-art-sky rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                <Value of="timer/mode" />
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <div className="relative w-full shrink-0 flex gap-[6px] justify-center items-center overflow-hidden">
              <p className="shrink-0 self-stretch text-center whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">
                <Value of="timer/total-min" />
              </p>
              <p className="shrink-0 self-stretch text-center whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">
                <Value of="timer/total-unit" />
              </p>
            </div>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">مدة الجلسة</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <Art name="lock-20" className="relative text-icon-default" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
            يظهر العد للمتدربين في التطبيق وشاشة القفل.
          </p>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
          on={[go('56-trainer-sessiontimer-ready-assumption', 'forward')]}
        >
          <Art name="pause" className="relative text-text-primary" />
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">إيقاف المؤقت</p>
        </Tap>
      </div>
      <ConfirmationToast
        v="default"
        className="absolute left-[20px] right-[20px] top-[calc(118px+var(--dt))] min-h-[60px]"
        t={['بدأ المؤقت', 'بدأت الاستراحة، والعد التنازلي ظاهر للمتدربين.']}
      />
      <Swap
        id={'56d-trainer-sessiontimer-running/786:19193'}
        set="seconds-counter"
        init="Tick=A"
        className="absolute left-[4px] w-[4px] top-[calc(60px+var(--dt))] h-[4px]"
      >
        <div className="absolute left-[4px] w-[4px] top-[calc(60px+var(--dt))] h-[4px]">
          <After
            seconds={1}
            on={[
              when(
                [eq(ref('timer/left-ones'), 0), [set('timer/left-ones', 10), set('timer/left-tens', sub(ref('timer/left-tens'), 1))]],
                [true, [set('proto/scratch', '-')]],
              ),
              when(
                [lt(ref('timer/left-tens'), 0), [set('timer/left-tens', 5), set('timer/left-min', sub(ref('timer/left-min'), 1))]],
                [true, [set('proto/scratch', '-')]],
              ),
              when(
                [lt(ref('timer/left-min'), 0), [set('timer/left-min', 0), set('timer/left-tens', 0), set('timer/left-ones', 1)]],
                [true, [set('proto/scratch', '-')]],
              ),
              set('timer/left-ones', sub(ref('timer/left-ones'), 1)),
              change('seconds-counter', 'Tick=B'),
            ]}
          />
        </div>
      </Swap>
    </Screen>
  );
}
