/** 30-Trainee-Assignment-Submission — Figma 166:2665 */
import { Art, Screen, StatusBarSpace, Tap, TextField } from '../ui';
import { go, open, ref, when, eq } from '../lib/actions';
import { Button, Input, StatusTag, TopBar } from '../design-system/components';

export default function Screen30TraineeAssignmentSubmission() {
  return (
    <Screen name="30-trainee-assignment-submission" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['المشروع 3']}
        a={[
          [
            when([eq(ref('nav/assignment-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/assignment-from'), 'camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/assignment-from'), 'dependent'), [go('49-dependent-home-under18-assumption', 'back')]], [true, []]),
            when([eq(ref('nav/assignment-from'), 'noura'), [go('69a-themes-dependenthome-noura', 'back')]], [true, []]),
            when([eq(ref('nav/assignment-from'), 'fahad'), [go('69b-themes-dependenthome-fahad', 'back')]], [true, []]),
            when([eq(ref('nav/assignment-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">النموذج الأولي</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <StatusTag v="warning" className="relative shrink-0 h-[24px]" t={['باقي 3 أيام']} />
            <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              الأربعاء 23 ديسمبر، 11:59 م
            </p>
          </div>
        </div>
        <Tap
          className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-art-sky rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary"
          on={[go('30b-trainee-assignment-detailspdf', 'forward')]}
        >
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
              <div className="relative w-[24px] shrink-0 h-[24px]">
                <Art name="vector-7" className="absolute left-[4px] top-[2px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تفاصيل المشروع</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                ملف PDF، المطلوب ومعايير التقييم
              </p>
            </div>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">فتح</p>
          </div>
        </Tap>
        <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            كل الحقول اللي عليها * إلزامية للتسليم.
          </p>
          <Input
            v="filled"
            className="relative w-full shrink-0"
            t={['اسم المشروع *', '30|اسم المشروع *|تطبيق مواعيد العيادة', 'تطبيق مواعيد العيادة', 'اسم المشروع *']}
          />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">وصف المشروع *</p>
            <div className="relative w-full min-h-[76px] shrink-0 flex flex-col items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
              <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
                نموذج يساعد المراجع يحجز موعده ويعدّله من شاشة واحدة.
              </p>
            </div>
          </div>
          <Input
            v="filled"
            className="relative w-full shrink-0"
            t={['رابط GitHub *', '30|رابط GitHub *|github.com/shahad/clinic-app', 'github.com/shahad/clinic-app', 'رابط GitHub *']}
          />
          <Input
            v="filled"
            className="relative w-full shrink-0"
            t={['رابط المشروع *', '30|رابط المشروع *|clinic-app.example.com', 'clinic-app.example.com', 'رابط المشروع *']}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">ملفات المشروع *</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
                <div className="relative w-[24px] shrink-0 h-[24px]">
                  <Art name="vector-7" className="absolute left-[4px] top-[2px] text-icon-default" />
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  النموذج الأولي - شهد.pdf
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  4.2 ميجابايت، تم الرفع
                </p>
              </div>
            </div>
          </div>
          <Tap
            className="relative w-full shrink-0 flex flex-col gap-[8px] items-center pt-[24px] pb-[24px] pr-[24px] pl-[24px] bg-surface-sheet rounded-[16px] outline-[1px] outline-dashed -outline-offset-[1px] outline-border-strong"
            on={[open('30c-trainee-assignment-attachmenu-overlay', 'fade')]}
          >
            <Art name="camera" className="relative text-icon-default" />
            <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">أضف ملفًا آخر</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
              رابط أو PDF، حتى 50 ميجابايت
            </p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">ملاحظة للمدرب (اختياري)</p>
          <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <TextField
              id={'30|ملاحظة للمدرب (اختياري)|اكتب ملاحظتك'}
              placeholder={'اكتب ملاحظتك'}
              label={'ملاحظة للمدرب (اختياري)'}
              className="text-right text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['تسليم المشروع']}
          a={[[go('30d-trainee-assignment-submitted', 'forward')]]}
        />
        <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          يمكنك التعديل حتى موعد التسليم.
        </p>
      </div>
    </Screen>
  );
}
