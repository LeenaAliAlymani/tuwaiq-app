import { mineKey } from '../app/activity';
/** 34-Trainee-CareerGuidance-Booking — Figma 167:2550 */
import { useBooking } from '../app/booking';
import { SegmentPick, TilePick } from '../ui/Form';
import { ChipPick } from '../ui/Form';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, set } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

const days: [string, number, boolean?][] = [
  ['الاثنين', 21],
  ['الثلاثاء', 22],
  ['الأربعاء', 23],
  ['الخميس', 24, true],
];

export default function Screen34TraineeCareerguidanceBooking() {
  const booking = useBooking();
  return (
    <Screen name="34-trainee-careerguidance-booking" minHeight={750} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['الإرشاد المهني']}
        a={[[go('39-graduate-home-default', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">احجز جلستك</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            30 دقيقة مع مرشد لمراجعة سيرتك وخطوتك التالية.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">موضوع الجلسة</p>
          <ChipPick id="34|موضوع الجلسة" options={['السيرة الذاتية', 'المقابلة', 'أخرى']} initial="السيرة الذاتية" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">اليوم</p>
          <TilePick
            id="34|اليوم"
            initial="الثلاثاء 22 ديسمبر"
            tall
            options={days.map(([name, n, off]) => ({
              value: `${name} ${n} ديسمبر`,
              off,
              label: (
                <>
                  <span className="text-[12px] font-medium leading-[16px]">{name}</span>
                  <span className="text-[16px] leading-[24px]">{n}</span>
                </>
              ),
            }))}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الوقت</p>
          <TilePick
            id="34|الوقت"
            initial="11:30 ص"
            options={[
              { value: '10:00 ص', label: '10:00 ص' },
              { value: '11:30 ص', label: '11:30 ص' },
              { value: '2:00 م', label: '2:00 م', off: true },
            ]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">طريقة الجلسة</p>
          <SegmentPick id="34|الطريقة" options={['حضوري', 'عن بعد']} initial="عن بعد" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{booking.when}</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            {booking.mode === 'عن بعد' ? 'جلسة عن بعد. يصلك الرابط قبلها بساعة.' : 'جلسة حضورية في مقر الأكاديمية. احضر قبلها بعشر دقائق.'}
          </p>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['تأكيد الحجز']}
          a={[[set(mineKey('session'), true), go('34b-trainee-careerguidance-confirmed', 'forward')]]}
        />
      </div>
    </Screen>
  );
}
