/** 63g-Profile-Initiative-Rate — Figma 650:29989 */
import { run } from '../app/runner';
import { ratingQuestions } from '../data/initiatives';
import { useVar } from '../lib/store';
import { TextArea, field } from '../ui/Form';
import { RatingQuestion } from '../ui/Initiatives';
import { Art, Screen, StatusBarSpace, Value } from '../ui';
import { call, eq, go, open, ref, set, when } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen63gProfileInitiativeRate() {
  const title = String(useVar('initiative/title'));
  return (
    <Screen name="63g-profile-initiative-rate" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تقييم المبادرة']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'back')]],
              [true, [go('63f-profile-initiatives', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
          <Value of="initiative/title" />
        </p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
          قيّم ما يهمك من 1 إلى 5، وكل الأسئلة اختيارية. تقييمك يصل إلى الأكاديمية دون اسمك.
        </p>
        {ratingQuestions.map((q, i) => (
          <RatingQuestion key={q} id={`63g|${title}|${i}`} text={q} />
        ))}
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            هل ترغب بإضافة أي ملاحظات حول المدرب أو العملية التعليمية أو المحتوى التدريبي أو غيرها؟
          </p>
          <TextArea id={`63g|${title}|ملاحظات`} label="ملاحظاتك" placeholder="اكتب ملاحظاتك هنا" slash />
        </div>
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إرسال التقييم']}
          a={[
            [
              call(() => {
                if (field(`63g|${title}|ملاحظات`).trim() || ratingQuestions.some((_, i) => field(`63g|${title}|${i}`))) return;
                run([
                  set('toast/title', 'ما فيه تقييم للإرسال'),
                  set('toast/body', 'جاوب على سؤال واحد على الأقل، أو اكتب ملاحظة.'),
                  open('00d-shared-toastoverlay-warning', 'fade'),
                ]);
                return false;
              }),
              set('rated/' + title, true),
              go('63g2-profile-initiative-rated', 'fade'),
            ],
          ]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
