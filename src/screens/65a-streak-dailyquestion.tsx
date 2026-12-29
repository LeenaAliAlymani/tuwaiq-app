/** 65a-Streak-DailyQuestion — Figma 881:37318 */
import { StreakText } from '../ui';
import { Art, After, Screen, StatusBarSpace, Swap } from '../ui';
import { change, go, ref, set, when, eq } from '../lib/actions';
import { AnswerOption, TopBar } from '../design-system/components';

export default function Screen65aStreakDailyquestion() {
  return (
    <Screen name="65a-streak-dailyquestion" layout="flex flex-col items-end" className="bg-surface-base">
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
            id={'65a-streak-dailyquestion/881:37359'}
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
            <StreakText part="ask" />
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
          <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[20px] text-text-secondary">اختر إجابة واحدة</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
          <AnswerOption
            v="default"
            className="relative w-full shrink-0"
            t={['الاتصال بالموقع مشفّر']}
            a={[[set('streak/today', 'Done'), go('65b-streak-answer-correct', 'fade')]]}
          />
          <AnswerOption
            v="default"
            className="relative w-full shrink-0"
            t={['الموقع موثوق دائمًا']}
            a={[
              [
                set('streak/today', 'Done'),
                set('streak/option-b', 'Wrong'),
                set('streak/option-c', 'Default'),
                set('streak/option-d', 'Default'),
                go('65c-streak-answer-wrong', 'fade'),
              ],
            ]}
          />
          <AnswerOption
            v="default"
            className="relative w-full shrink-0"
            t={['الموقع حكومي']}
            a={[
              [
                set('streak/today', 'Done'),
                set('streak/option-b', 'Default'),
                set('streak/option-c', 'Wrong'),
                set('streak/option-d', 'Default'),
                go('65c-streak-answer-wrong', 'fade'),
              ],
            ]}
          />
          <AnswerOption
            v="default"
            className="relative w-full shrink-0"
            t={['الجهاز خالٍ من الفيروسات']}
            a={[
              [
                set('streak/today', 'Done'),
                set('streak/option-b', 'Default'),
                set('streak/option-c', 'Default'),
                set('streak/option-d', 'Wrong'),
                go('65c-streak-answer-wrong', 'fade'),
              ],
            ]}
          />
        </div>
      </div>
    </Screen>
  );
}
