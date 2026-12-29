/** 65d-Streak-Celebration — Figma 881:37321 */
import { After, Art, Screen, StatusBarSpace, StreakText, Swap } from '../ui';
import { change, go, ref, when, eq } from '../lib/actions';
import { Button, StreakDay } from '../design-system/components';

export default function Screen65dStreakCelebration() {
  return (
    <Screen name="65d-streak-celebration" minHeight={594} layout="flex flex-col items-end" className="bg-surface-brand-strong">
      <div className="absolute left-[0px] w-[40px] top-[calc(120px+var(--dt))] h-[40px] bg-surface-motif-on-brand" />
      <div className="absolute left-[40px] w-[40px] top-[calc(160px+var(--dt))] h-[40px] bg-surface-motif-on-brand" />
      <div className="absolute left-[0px] w-[40px] top-[calc(200px+var(--dt))] h-[40px] bg-surface-motif-on-brand" />
      <div className="absolute right-[40px] w-[40px] top-[calc(90px+var(--dt))] h-[40px] bg-surface-motif-on-brand" />
      <div className="absolute right-[0px] w-[40px] top-[calc(130px+var(--dt))] h-[40px] bg-surface-motif-on-brand" />
      <StatusBarSpace />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] justify-center items-center pr-[20px] pl-[20px] overflow-hidden">
        <Swap
          id={'65d-streak-celebration/881:37550'}
          scale={[64, 72, 2.5, 2.5]}
          set="streak-flame"
          init="الإطار=1"
          className="relative w-[160px] h-[180px] shrink-0"
        >
          <div className="relative w-[160px] h-[180px] shrink-0">
            <After seconds={0.5} on={[change('streak-flame', 'الإطار=2')]} />
            <Art name="shape-44" className="absolute left-[0px] top-[0px] bottom-[0px] text-gradient-accent" />
            <Art name="shape-80" className="absolute left-[40px] top-[80px] text-art-sun" />
            <Art name="shape-45" className="absolute left-[60px] top-[120px] text-text-on-action" />
          </div>
        </Swap>
        <p className="w-full shrink-0 text-center text-[96px] font-bold leading-[104px] text-gradient-accent">
          <StreakText part="count" />
        </p>
        <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[34px] text-text-on-action">
          <StreakText part="daysWord" />
        </p>
        <p className="w-full shrink-0 text-center whitespace-pre-line text-[16px] font-medium leading-[26px] text-text-on-brand-muted">
          <StreakText part="celebrate" />
        </p>
        <div className="relative w-full shrink-0 flex justify-between items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-motif-on-brand rounded-[16px] overflow-hidden">
          <StreakDay v="done" className="relative w-[38px] shrink-0" t={['ن']} />
          <StreakDay v="done" className="relative w-[38px] shrink-0" t={['ث']} />
          <StreakDay v="done" className="relative w-[38px] shrink-0" t={['ر']} />
          <StreakDay v="done" className="relative w-[38px] shrink-0" t={['خ']} />
          <StreakDay v="done" className="relative w-[38px] shrink-0" t={['ج']} />
          <StreakDay v="done" className="relative w-[38px] shrink-0" t={['س']} />
          <StreakDay v="done" className="relative w-[38px] shrink-0" t={['اليوم']} />
        </div>
      </div>
      <div className="relative w-full shrink-0 flex flex-col items-end pt-[12px] pb-[32px] pr-[20px] pl-[20px] overflow-hidden">
        <Button
          v="inverse-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['العودة للرئيسية']}
          a={[
            [
              when([eq(ref('nav/streak-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
              when([eq(ref('nav/streak-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
              when([eq(ref('nav/streak-from'), 'visitor'), [go('44-shared-home-default', 'back')]], [true, []]),
            ],
          ]}
        />
      </div>
    </Screen>
  );
}
