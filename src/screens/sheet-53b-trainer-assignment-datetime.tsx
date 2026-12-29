/** Overlay / 53b-Trainer-Assignment-DateTime — Figma 852:36741 */
import { cx } from '../lib/cx';
import { setVar, useVar } from '../lib/store';
import { Chip } from '../ui/Chips';
import { Art, Screen, Tap } from '../ui';
import { close, go, ref, when, eq } from '../lib/actions';
import { Button } from '../design-system/components';

const week = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const names = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
/** ديسمبر 2026 يبدأ الثلاثاء، وأيام ما قبل اليوم (20) مقفلة */
function pick(day: number, time: string) {
  setVar('due/day', String(day));
  setVar('due/time-text', time);
  setVar('due/label', `${names[(day + 1) % 7]} ${day} ديسمبر، ${time}`);
}

export default function ScreenSheet53bTrainerAssignmentDatetime() {
  const day = Number(useVar('due/day'));
  const time = String(useVar('due/time-text'));
  return (
    <Screen name="sheet-53b-trainer-assignment-datetime" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">موعد التسليم</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[close()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
            <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">ديسمبر 2026</p>
            <div className="w-full grid grid-cols-7 gap-y-[4px] justify-items-center">
              {week.map((d) => (
                <span key={d} className="text-[12px] font-medium leading-[16px] text-text-secondary">
                  {d}
                </span>
              ))}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                <button
                  key={d}
                  type="button"
                  disabled={d < 20}
                  aria-pressed={d === day}
                  onClick={() => pick(d, time)}
                  style={d === 1 ? { gridColumnStart: 3 } : undefined}
                  className={cx(
                    'w-[40px] h-[40px] rounded-full text-center text-[16px] leading-[24px]',
                    d < 20
                      ? 'text-text-secondary opacity-[0.6]'
                      : d === day
                        ? 'tap bg-surface-brand-soft font-semibold text-text-action outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary'
                        : 'tap text-text-primary',
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الوقت</p>
            <div className="relative w-full shrink-0 flex flex-wrap gap-[8px]">
              {['6:00 م', '9:00 م', '11:59 م'].map((h) => (
                <Chip key={h} label={h} on={h === time} onClick={() => pick(day, h)} />
              ))}
            </div>
            <Button
              v="primary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['تأكيد الموعد']}
              a={[
                [
                  when([eq(ref('task/type'), 'واجب'), [go('53-trainer-createtask-homework', 'fade')]], [true, []]),
                  when([eq(ref('task/type'), 'مشروع'), [go('53c-trainer-createtask-project', 'fade')]], [true, []]),
                  when([eq(ref('task/type'), 'نشاط'), [go('53e-trainer-createtask-activity', 'fade')]], [true, []]),
                ],
              ]}
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
