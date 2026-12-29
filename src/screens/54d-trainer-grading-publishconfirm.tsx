/** 54d-Trainer-Grading-PublishConfirm — Figma 786:18815 */
import { call, go, set } from '../lib/actions';
import { Button } from '../design-system/components';
import { Screen, Tap } from '../ui';
import { publishGrades } from '../ui/Grading';
import Screen54 from './54-trainer-grading-inprogress';

/** سؤال التأكيد فوق صفحة التقييم نفسها */
export default function Screen54dTrainerGradingPublishconfirm() {
  return (
    <Screen name="54d-trainer-grading-publishconfirm" size="narrow" className="bg-surface-base">
      <div aria-hidden inert className="absolute inset-0">
        <Screen54 />
      </div>
      <Tap
        className="absolute inset-0 bleed-media bg-surface-scrim opacity-[0.6]"
        on={[go('54-trainer-grading-inprogress', 'fade')]}
        label="إغلاق"
      />
      <div
        role="alertdialog"
        aria-label="نشر الدرجات؟"
        className="absolute inset-x-[20px] top-1/2 -translate-y-1/2 mx-auto max-w-[400px] flex flex-col gap-[20px] p-[20px] bg-surface-sheet rounded-[24px]"
      >
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">نشر الدرجات؟</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            يصل إشعار للمتدربين بدرجاتهم وملاحظاتك. تقدر تعدّل الدرجة بعد النشر.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Button
            v="primary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['نشر']}
            a={[
              [
                call(publishGrades),
                set('toast/title', 'نُشرت الدرجات'),
                set('toast/body', 'وصل إشعار للمتدربين، ورجعناك لصفحة المعسكر.'),
                go('50c-trainer-bootcamp-confirmed', 'forward'),
              ],
            ]}
          />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['رجوع']}
            a={[[go('54-trainer-grading-inprogress', 'fade')]]}
          />
        </div>
      </div>
    </Screen>
  );
}
