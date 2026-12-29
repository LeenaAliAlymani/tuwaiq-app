/** 65c-Streak-Answer-Wrong — Figma 881:37320 */
import { After, Art, Screen, StatusBarSpace, StreakText, Swap } from '../ui';
import { change, go, ref, when, eq } from '../lib/actions';
import { AnswerOption, Button, TopBar } from '../design-system/components';

export default function Screen65cStreakAnswerWrong() {
  return (
    <Screen name="65c-streak-answer-wrong" layout="flex flex-col items-end" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky" />
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['سؤال اليوم']}
        a={[
          [
            when([eq(ref('nav/streak-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/streak-from'), 'new'), [go('23n-newuser-home-firstday', 'back')]], [true, []]),
            when([eq(ref('nav/streak-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
            when([eq(ref('nav/streak-from'), 'visitor'), [go('44-shared-home-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-end pt-[4px] pb-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-brand-strong rounded-[16px] overflow-hidden">
          <Swap
            id={'65c-streak-answer-wrong/881:37492'}
            scale={[64, 72, 0.4375, 0.4375]}
            set="streak-flame"
            init="الإطار=1"
            className="relative w-[28px] shrink-0 h-[31.5px]"
          >
            <div className="relative w-[28px] shrink-0 h-[31.5px]">
              <After seconds={0.5} on={[change('streak-flame', 'الإطار=2')]} />
              <Art name="shape-41" className="absolute left-[0px] top-[0px] bottom-[0px] text-gradient-accent" />
              <Art name="shape-42" className="absolute left-[7px] top-[14px] text-art-sun" />
              <Art name="shape-43" className="absolute left-[10.5px] top-[21px] text-text-on-action" />
            </div>
          </Swap>
          <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-on-action">
            <StreakText part="reached" />
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start overflow-hidden">
          <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
            <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-semibold leading-[16px] text-text-primary">
              الأمن السيبراني
            </p>
          </div>
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[30px] text-text-primary">
            ماذا يعني رمز القفل بجانب رابط الموقع؟
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
          <AnswerOption v="correct" className="relative w-full shrink-0" t={['الاتصال بالموقع مشفّر']} />
          <Swap
            id={'65c-streak-answer-wrong/881:37506'}
            set="answer-option"
            init="State=Wrong"
            bind={{ State: 'streak/option-b' }}
            t={{ label: 'الموقع موثوق دائمًا' }}
            className="relative w-full shrink-0"
          >
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-error rounded-[16px] outline-[2px] outline-solid -outline-offset-[2px] outline-text-error">
              <Art name="x-3" className="relative" />
              <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">الموقع موثوق دائمًا</p>
            </div>
          </Swap>
          <Swap
            id={'65c-streak-answer-wrong/881:37509'}
            set="answer-option"
            init="State=Default"
            bind={{ State: 'streak/option-c' }}
            t={{ label: 'الموقع حكومي' }}
            className="relative w-full shrink-0"
          >
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-[6px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden" />
              <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">الموقع حكومي</p>
            </div>
          </Swap>
          <Swap
            id={'65c-streak-answer-wrong/881:37512'}
            set="answer-option"
            init="State=Default"
            bind={{ State: 'streak/option-d' }}
            t={{ label: 'الجهاز خالٍ من الفيروسات' }}
            className="relative w-full shrink-0"
          >
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-[6px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden" />
              <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">الجهاز خالٍ من الفيروسات</p>
            </div>
          </Swap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-action">لا بأس، سلسلتك مستمرة</p>
          <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
            القفل يعني أن بياناتك مشفّرة بينك وبين الموقع، ولا يعني أن صاحب الموقع موثوق.
          </p>
        </div>
      </div>
      <div
        className="relative w-full shrink-0 bleed-bar flex flex-col items-end pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet overflow-hidden"
        style={{ boxShadow: 'inset 0 1px 0 var(--border-default)' }}
      >
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['متابعة']}
          a={[[go('65d-streak-celebration', 'fade')]]}
        />
      </div>
    </Screen>
  );
}
