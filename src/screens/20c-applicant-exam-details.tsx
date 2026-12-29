/** 20c-Applicant-Exam-Details — Figma 732:18247 */
import { useRegistered } from '../app/activity';
import { examOf } from '../data/catalog';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, open, set } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen20cApplicantExamDetails() {
  const a = useRegistered();
  return (
    <Screen name="20c-applicant-exam-details" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تفاصيل الاختبار']}
        a={[[go('20-applicant-tracker-nominated', 'forward')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Art name="chart-48" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{a.title}</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                يبدأ {a.date}، {a.mode === 'حضوري' ? 'الرياض' : 'عن بعد'}
              </p>
            </div>
          </div>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">رقم التسجيل TQ-10482</p>
        </div>
        <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">اختبار القبول</p>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="globe" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الطريقة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">عن بعد</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="timer" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">60 دقيقة</p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 self-stretch flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="clock-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الوقت</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">7:00 م</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 self-stretch flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="calendar" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التاريخ</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">{examOf(a).date}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-brand-soft rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">رابط الاختبار</p>
          <Tap
            className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-end items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[
              set('toast/title', 'الرابط ما فتح بعد'),
              set('toast/body', 'يفتح قبل موعد الاختبار بعشر دقائق.'),
              open('00c-shared-toastoverlay', 'fade'),
            ]}
          >
            <p className="flex-1 min-w-0 text-left text-[16px] font-normal leading-[24px] text-text-action">exam.tuwaiq.edu.sa/TQ-10482</p>
            <Art name="globe-20" className="relative text-icon-default" />
          </Tap>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            يفتح الرابط قبل الموعد بعشر دقائق، ونرسله لك في الإشعارات.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">قبل الاختبار</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">حاسب محمول وكاميرا تعمل</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">اتصال إنترنت مستقر</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">هويتك الوطنية أو الإقامة</p>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['ذكّرني قبل الاختبار']}
          a={[
            [set('toast/title', 'تم ضبط التذكير'), set('toast/body', 'ننبهك قبل الاختبار بساعة.'), open('00c-shared-toastoverlay', 'fade')],
          ]}
        />
      </div>
    </Screen>
  );
}
