/** 53e-Trainer-CreateTask-Activity — Figma 611:28381 */
import { setVar, useVar } from '../lib/store';
import { field } from '../ui/Form';
import { UploadBox } from '../ui/Form';
import { TextArea } from '../ui/Form';
import { Art, Screen, StatusBarSpace } from '../ui';
import { call, eq, go, open, ref, set, when } from '../lib/actions';
import { Button, FilterChip, Input, ListRow, TopBar } from '../design-system/components';

export default function Screen53eTrainerCreatetaskActivity() {
  const due = String(useVar('due/label'));
  return (
    <Screen name="53e-trainer-createtask-activity" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['مهمة جديدة']}
        a={[
          [
            when([eq(ref('nav/task-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/task-from'), 'camp'), [go('50b-trainer-bootcamp-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">نوع المهمة</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <FilterChip
              v="default-2"
              className="relative shrink-0 min-h-[44px]"
              t={['واجب']}
              a={[[go('53-trainer-createtask-homework', 'fade')]]}
            />
            <FilterChip v="selected-2" className="relative shrink-0 min-h-[44px]" t={['نشاط']} a={[[set('proto/scratch', '-')]]} />
          </div>
        </div>
        <Input
          v="filled"
          className="relative w-full shrink-0"
          t={['العنوان', '53|العنوان|أساسيات اختبار قابلية الاستخدام', 'أساسيات اختبار قابلية الاستخدام', 'العنوان']}
        />
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الوصف</p>
          <TextArea id="53e|وصف" label="الوصف" initial="اقرأ المقال واكتب ثلاث نقاط تطبّقها في مشروعك." count={false} />
        </div>
        <Input
          v="filled-5"
          className="relative w-full shrink-0"
          t={['موعد التسليم', due]}
          a={[
            [
              set('task/type', 'نشاط'),
              call(() => setVar('task/grade', field('53|الدرجة الكاملة|100', '100') || '100')),
              call(() =>
                setVar(
                  'task/title',
                  field('53|العنوان|أساسيات اختبار قابلية الاستخدام', 'أساسيات اختبار قابلية الاستخدام').trim() ||
                    'أساسيات اختبار قابلية الاستخدام',
                ),
              ),
              open('sheet-53b-trainer-assignment-datetime', 'sheet'),
            ],
          ]}
        />
        <Input v="filled" className="relative w-full shrink-0" t={['الدرجة الكاملة', '53|الدرجة الكاملة|100', '100', 'الدرجة الكاملة']} />
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المرفقات</p>
          <UploadBox id="53e|مرفق" icon="upload" title="أضف ملفًا أو رابطًا" hint="صورة أو PDF، حتى 50 ميجابايت" maxMb={50} />
        </div>
        <ListRow
          v="toggle-off"
          className="relative w-full shrink-0"
          t={['إشعار المتدربين عند النشر', 'يصل إلى 20 متدربًا', '53e-trainer-createtask-activity/I611:28400;189:9799']}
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
                set('task/review-title', 'تأكيد المهمة'),
                set('task/type', 'نشاط'),
                call(() => setVar('task/grade', field('53|الدرجة الكاملة|100', '100') || '100')),
                call(() =>
                  setVar(
                    'task/title',
                    field('53|العنوان|أساسيات اختبار قابلية الاستخدام', 'أساسيات اختبار قابلية الاستخدام').trim() ||
                      'أساسيات اختبار قابلية الاستخدام',
                  ),
                ),
                go('53d-trainer-createtask-review', 'forward'),
              ],
            ]}
          />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['حفظ مسودة']}
            a={[
              [
                set('toast/title', 'حُفظت المسودة'),
                set('toast/body', 'تقدر تكملها وتنشرها في أي وقت.'),
                go('50c-trainer-bootcamp-confirmed', 'forward'),
              ],
            ]}
          />
        </div>
      </div>
    </Screen>
  );
}
