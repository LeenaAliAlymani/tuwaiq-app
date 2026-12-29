/** 30b-Trainee-Assignment-DetailsPDF — Figma 271:7214 */
import { say } from '../app/people';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, open, set } from '../lib/actions';
import { StatusTag, TopBar } from '../design-system/components';

export default function Screen30bTraineeAssignmentDetailspdf() {
  return (
    <Screen name="30b-trainee-assignment-detailspdf" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تفاصيل المشروع']}
        a={[[go('30-trainee-assignment-submission', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[24px] items-start pt-[24px] pb-[32px] pr-[20px] pl-[20px] bg-surface-sheet rounded-[8px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">النموذج الأولي</p>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
              <StatusTag v="warning" className="relative shrink-0 h-[24px]" t={['باقي 3 أيام']} />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                الأربعاء 23 ديسمبر، 11:59 م
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المطلوب</p>
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
              ابنِ نموذجًا أوليًا قابلًا للتفاعل لأهم رحلة في مشروعك، وجهّزه لاختبار المستخدم.
            </p>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">معايير التقييم</p>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
                <Art name="check-20" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                  رحلة كاملة من البداية إلى النهاية
                </p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
                <Art name="check-20" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                  اتساق المكونات والألوان
                </p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
                <Art name="check-20" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">وضوح النصوص العربية</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]"
          on={[
            set('toast/title', 'بدأ التحميل'),
            set('toast/body', 'تلقى الملف في تطبيق الملفات.'),
            open('00c-shared-toastoverlay', 'fade'),
          ]}
        >
          <Art name="download" className="relative text-p-text-on-action" />
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">تحميل الملف</p>
        </Tap>
        <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          {say('ملف PDF من المدرب عبدالله.')}
        </p>
      </div>
    </Screen>
  );
}
