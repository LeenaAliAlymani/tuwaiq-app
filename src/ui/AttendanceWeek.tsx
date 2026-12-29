import { go } from '../lib/actions';
import { useVar } from '../lib/store';
import { Button } from '../design-system/components';
import { Art } from './Art';
import { Tap } from './Tap';

/** سجل أسبوع 13 – 17 ديسمبر: بعد إرسال العذر يتحول الزر إلى «تم رفع العذر» */
export function AttendanceWeek({ excused = false }: { excused?: boolean }) {
  const saved = useVar('attendance/excuse');
  const sent = excused || saved === 'sent';
  return (
    <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
        <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">29</p>
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حضور</p>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">1</p>
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غياب</p>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">3%</p>
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">نسبة الغياب</p>
        </div>
      </div>
      <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-center items-center pt-[4px] overflow-hidden">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[go('26b-trainee-attendancelog-previousweek', 'fade')]}
            label="الأسبوع السابق"
          >
            <Art name="chevron-right-20" className="relative text-text-action" />
          </Tap>
          <p className="flex-1 min-w-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">13 – 17 ديسمبر</p>
          <Art name="chevron-left" className="relative opacity-[0.4]" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الخميس 17 ديسمبر</p>
            <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                <Art name="check-16" className="relative text-text-success" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
              </div>
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                <Art name="check-16" className="relative text-text-success" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأربعاء 16 ديسمبر</p>
            <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                <Art name="check-16" className="relative text-text-success" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
              </div>
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                <Art name="check-16" className="relative text-text-success" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الثلاثاء 15 ديسمبر</p>
            <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                <Art name="check-16" className="relative text-text-success" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
              </div>
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                <Art name="check-16" className="relative text-text-success" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الاثنين 14 ديسمبر</p>
            <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-error rounded-[10px] overflow-hidden">
                <Art name="x-2" className="relative text-text-error" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-error">غائب</p>
              </div>
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-error rounded-[10px] overflow-hidden">
                <Art name="x-2" className="relative text-text-error" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-error">غائب</p>
              </div>
            </div>
          </div>
          {sent ? (
            <div className="w-full h-[48px] shrink-0 flex gap-[8px] justify-center items-center bg-surface-disabled rounded-[12px] text-text-secondary">
              <Art name="clock-20" className="relative" />
              <p className="whitespace-nowrap text-[16px] font-semibold leading-[24px]">العذر قيد المراجعة</p>
            </div>
          ) : (
            <Button
              v="soft-default-compact"
              className="relative w-full min-h-[44px] shrink-0"
              t={['رفع عذر']}
              a={[[go('27-trainee-absenceexcuse-default', 'forward')]]}
            />
          )}
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأحد 13 ديسمبر</p>
            <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                <Art name="check-16" className="relative text-text-success" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
              </div>
              <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                <Art name="check-16" className="relative text-text-success" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
    </div>
  );
}
