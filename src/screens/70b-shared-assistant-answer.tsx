/** 70b-Shared-Assistant-Answer — Figma 677:17757 */
import { Art, Screen, ComposerField, ComposerSend, StatusBarSpace, Tap, Value } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';

export default function Screen70bSharedAssistantAnswer() {
  return (
    <Screen name="70b-shared-assistant-answer" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[8px] pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[go('70-trainee-assistant-start', 'back')]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
        <Art name="sparkles-40" className="relative" />
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المساعد الذكي</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            يجاوبك عن المعسكرات وتسجيلك
          </p>
        </div>
      </div>
      <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <div className="relative w-[264px] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-action-primary rounded-[16px]">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-on-action">
              <Value of="assistant/question" />
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end">
          <div className="relative w-[264px] shrink-0 flex flex-col gap-[12px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              <Value of="assistant/answer" />
            </p>
            <Tap
              className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] justify-center items-center bg-surface-brand-soft rounded-[12px] overflow-hidden"
              on={[
                set('nav/faq-from', 'assistant'),
                set('nav/certificates-from', 'assistant'),
                set('nav/attendance-from', 'assistant'),
                when(
                  [eq(ref('assistant/topic'), 'badges'), [set('user/home', 'trainee'), go('63h3-profile-achievements-badges', 'forward')]],
                  [eq(ref('assistant/topic'), 'qr'), [go('24-trainee-barcode-online', 'forward')]],
                  [eq(ref('assistant/topic'), 'assignment'), [go('30-trainee-assignment-submission', 'forward')]],
                ),
                when(
                  [eq(ref('assistant/topic'), 'calendar'), [go('26-trainee-attendancelog-default', 'forward')]],
                  [true, [set('assistant/last-opened', 'calendar')]],
                ),
                when(
                  [eq(ref('assistant/topic'), 'search'), [go('10-visitor-activities-all', 'forward')]],
                  [true, [set('assistant/last-opened', 'search')]],
                ),
                when(
                  [eq(ref('assistant/topic'), 'award'), [go('40-graduate-certificates-default', 'forward')]],
                  [true, [set('assistant/last-opened', 'award')]],
                ),
                when(
                  [eq(ref('assistant/topic'), 'help'), [go('64b-shared-faq', 'forward')]],
                  [true, [set('assistant/last-opened', 'help')]],
                ),
              ]}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                افتح الصفحة
              </p>
            </Tap>
          </div>
        </div>
        <Tap
          className="relative min-h-[44px] shrink-0 flex justify-center items-center pr-[16px] pl-[16px] bg-surface-card rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
          on={[go('70-trainee-assistant-start', 'forward')]}
        >
          <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
            اسأل سؤالًا ثانيًا
          </p>
        </Tap>
        <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-secondary">
          قد يخطئ المساعد، تأكد من المعلومات المهمة.
        </p>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex gap-[8px] justify-start items-center pt-[12px] pb-[calc(12px+max(env(safe-area-inset-bottom),12px))] pr-[16px] pl-[16px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative flex-1 min-w-0 min-h-[48px] flex justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
          <ComposerField kind="assistant" placeholder="اكتب سؤالك" />
        </div>
        <ComposerSend kind="assistant" icon="send-48" />
      </div>
    </Screen>
  );
}
