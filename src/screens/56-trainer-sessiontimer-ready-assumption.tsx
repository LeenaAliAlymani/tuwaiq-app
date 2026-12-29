/** 56-Trainer-SessionTimer-Ready-Assumption — Figma 169:3912 */
import { Art, Screen, StatusBarSpace, Tap, Value } from '../ui';
import { go, ref, set, when, eq, add, sub, gt, lt } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen56TrainerSessiontimerReadyAssumption() {
  return (
    <Screen name="56-trainer-sessiontimer-ready-assumption" minHeight={662} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-40px] bottom-[calc(116px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-20px] top-[calc(44px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['مؤقت الجلسة']}
        a={[
          [
            when([eq(ref('nav/timer-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/timer-from'), 'camp'), [go('50b-trainer-bootcamp-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] items-center pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-full">
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">استراحة</p>
          </div>
          <Tap
            className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full"
            on={[go('56b-trainer-sessiontimer-task', 'none')]}
          >
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">مهمة</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full"
            on={[go('56c-trainer-sessiontimer-presentation', 'none')]}
          >
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">عرض</p>
          </Tap>
        </div>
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
              <p className="shrink-0 text-right whitespace-nowrap text-[40px] font-bold leading-[48px] text-text-primary">:00</p>
              <p className="shrink-0 text-right whitespace-nowrap text-[40px] font-bold leading-[48px] text-text-primary">
                <Value of="timer/min-break" />
              </p>
            </div>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              <Value of="timer/unit-break" />
            </p>
            <div className="relative shrink-0 flex justify-start items-center pt-[8px] pb-[8px] pr-[20px] pl-[20px] bg-art-sky rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">استراحة</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Tap
            className="relative w-[48px] shrink-0 h-[48px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[
              when(
                [lt(ref('timer/min-break'), 60), [set('timer/min-break', add(ref('timer/min-break'), 5))]],
                [true, [set('proto/scratch', '-')]],
              ),
              when([lt(ref('timer/min-break'), 11), [set('timer/unit-break', 'دقائق')]], [true, [set('timer/unit-break', 'دقيقة')]]),
            ]}
            label="زيادة"
          >
            <Art name="plus-24" className="relative text-icon-default" />
          </Tap>
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <div className="relative w-full shrink-0 flex gap-[6px] justify-center items-center overflow-hidden">
              <p className="shrink-0 self-stretch text-center whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">
                <Value of="timer/min-break" />
              </p>
              <p className="shrink-0 self-stretch text-center whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">
                <Value of="timer/unit-break" />
              </p>
            </div>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">المدة</p>
          </div>
          <Tap
            className="relative w-[48px] shrink-0 h-[48px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[
              when(
                [gt(ref('timer/min-break'), 5), [set('timer/min-break', sub(ref('timer/min-break'), 5))]],
                [true, [set('proto/scratch', '-')]],
              ),
              when([lt(ref('timer/min-break'), 11), [set('timer/unit-break', 'دقائق')]], [true, [set('timer/unit-break', 'دقيقة')]]),
            ]}
            label="تقليل"
          >
            <Art name="minus-24" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <Art name="lock-20" className="relative text-icon-default" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
            يظهر العد للمتدربين في التطبيق وشاشة القفل.
          </p>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full-7"
          className="relative w-full min-h-[48px] shrink-0"
          t={['بدء المؤقت']}
          a={[
            [
              set('timer/left-min', ref('timer/min-break')),
              set('timer/left-tens', 0),
              set('timer/left-ones', 0),
              set('timer/total-min', ref('timer/min-break')),
              set('timer/total-unit', ref('timer/unit-break')),
              set('timer/mode', 'استراحة'),
              set('timer/started', 'بدأت الاستراحة، والعد التنازلي ظاهر للمتدربين.'),
              go('56d-trainer-sessiontimer-running', 'fade'),
            ],
          ]}
        />
      </div>
    </Screen>
  );
}
