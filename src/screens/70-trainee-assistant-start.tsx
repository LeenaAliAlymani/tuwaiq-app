/** 70-Trainee-Assistant-Start — Figma 677:17714 */
import { Art, Screen, ComposerField, ComposerSend, StatusBarSpace, Tap } from '../ui';
import { go, ref, set, when, eq, neq, and } from '../lib/actions';

export default function Screen70TraineeAssistantStart() {
  return (
    <Screen name="70-trainee-assistant-start" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[8px] pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[
            when([eq(ref('nav/assistant-from'), 'discover'), [go('10-visitor-activities-all', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'applicant'), [go('20b-applicant-home-status', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'graduate'), [go('39-graduate-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'parent'), [go('44-shared-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'exec'), [go('59-executive-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
            when(
              [
                and(eq(ref('nav/assistant-from'), 'journeys'), eq(ref('user/home'), 'trainee')),
                [go('63b2-trainee-journeys-shahad', 'back')],
              ],
              [true, []],
            ),
            when(
              [
                and(eq(ref('nav/assistant-from'), 'journeys'), neq(ref('user/home'), 'trainee')),
                [go('63b-shared-journeys-default', 'back')],
              ],
              [true, []],
            ),
            when([eq(ref('nav/assistant-from'), 'trainee-profile'), [go('63a-trainee-profile-star', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'guest-error'), [go('09-visitor-home-error', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'trainee-empty'), [go('23-trainee-home-empty', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'dep-empty'), [go('63-shared-profile-dependents-empty', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'guest-journeys'), [go('09d-guest-journeys', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'guest-profile'), [go('09e-guest-profile', 'back')]], [true, []]),
            when([eq(ref('nav/assistant-from'), 'guest'), [go('09-guest-home', 'back')]], [true, []]),
          ]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
        <Art name="sparkles-40" className="relative" />
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المساعد الذكي</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            يجاوبك عن معسكرك وحضورك ومشاريعك
          </p>
        </div>
      </div>
      <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[48px] pb-[16px] overflow-hidden">
          <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[32px] text-text-primary">كيف أساعدك؟</p>
          <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
            اختر سؤالًا أو اكتب سؤالك.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[
              set('assistant/topic', 'calendar'),
              set('assistant/question', 'كيف أرفع عذر غياب؟'),
              set('assistant/answer', 'افتح صفحة الحضور واختر يوم الغياب، ثم اكتب السبب وأرفق العذر.'),
              set('1165:21', 'trainee'),
              go('70b-shared-assistant-answer', 'forward'),
            ]}
          >
            <Art name="clock-2" className="relative text-text-action" />
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">كيف أرفع عذر غياب؟</p>
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[
              set('assistant/topic', 'qr'),
              set('assistant/question', 'كيف أسجّل حضوري بالباركود؟'),
              set('assistant/answer', 'اعرض رمزك للمشرف عند الدخول، ويتغيّر الرمز تلقائيًا كل 30 ثانية.'),
              set('1165:21', 'trainee'),
              go('70b-shared-assistant-answer', 'forward'),
            ]}
          >
            <Art name="qr-20" className="relative text-text-action" />
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              كيف أسجّل حضوري بالباركود؟
            </p>
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[
              set('assistant/topic', 'assignment'),
              set('assistant/question', 'متى موعد تسليم المشروع 3؟'),
              set('assistant/answer', 'آخر موعد الأربعاء 23 ديسمبر، 11:59 م.'),
              set('1165:21', 'trainee'),
              go('70b-shared-assistant-answer', 'forward'),
            ]}
          >
            <Art name="folder-20" className="relative text-text-action" />
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              متى موعد تسليم المشروع 3؟
            </p>
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[
              set('assistant/topic', 'badges'),
              set('assistant/question', 'أين أجد شاراتي؟'),
              set('assistant/answer', 'شهاداتك وشاراتك في صفحة الإنجازات، وتقدر تعرضها وتشاركها.'),
              set('1165:21', 'trainee'),
              go('70b-shared-assistant-answer', 'forward'),
            ]}
          >
            <Art name="award-20" className="relative text-text-action" />
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">أين أجد شاراتي؟</p>
          </Tap>
        </div>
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
