/** 53d-Trainer-CreateTask-Review — Figma 611:28504 */
import { Art, Screen, StatusBarSpace, Value } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { Button, ListRow, TopBar } from '../design-system/components';

export default function Screen53dTrainerCreatetaskReview() {
  return (
    <Screen name="53d-trainer-createtask-review" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تأكيد المهمة']}
        a={[
          [
            when([eq(ref('task/type'), 'واجب'), [go('53-trainer-createtask-homework', 'back')]], [true, []]),
            when([eq(ref('task/type'), 'مشروع'), [go('53c-trainer-createtask-project', 'back')]], [true, []]),
            when([eq(ref('task/type'), 'نشاط'), [go('53e-trainer-createtask-activity', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
            <Value of="task/title" />
          </p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            راجع التفاصيل قبل ما تنزل للمتدربين.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start pt-[8px] pb-[8px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">النوع</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
              <Value of="task/type" />
            </p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">موعد التسليم</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
              <Value of="due/label" />
            </p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              الدرجة الكاملة
            </p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
              <Value of="task/grade" />
            </p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">يصل إلى</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">20 متدربًا</p>
          </div>
        </div>
        <ListRow
          v="toggle-off"
          className="relative w-full shrink-0"
          t={['إشعار المتدربين عند النشر', 'يصل إلى 20 متدربًا', '53d-trainer-createtask-review/I611:28607;189:9799']}
        />
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Button
            v="primary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['نشر']}
            a={[
              [
                when(
                  [
                    eq(ref('task/type'), 'مشروع'),
                    [set('toast/title', 'نُشر المشروع'), set('toast/body', 'وصل للمتدربين، ورجعناك لصفحة المعسكر.')],
                  ],
                  [true, [set('toast/title', 'نُشرت المهمة'), set('toast/body', 'وصلت للمتدربين، ورجعناك لصفحة المعسكر.')]],
                ),
                go('50c-trainer-bootcamp-confirmed', 'forward'),
              ],
            ]}
          />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['تعديل']}
            a={[
              [
                when([eq(ref('task/type'), 'واجب'), [go('53-trainer-createtask-homework', 'back')]], [true, []]),
                when([eq(ref('task/type'), 'مشروع'), [go('53c-trainer-createtask-project', 'back')]], [true, []]),
                when([eq(ref('task/type'), 'نشاط'), [go('53e-trainer-createtask-activity', 'back')]], [true, []]),
              ],
            ]}
          />
        </div>
      </div>
    </Screen>
  );
}
