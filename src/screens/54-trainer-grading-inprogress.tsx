/** 54-Trainer-Grading-InProgress — Figma 169:3777 */
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { Avatar, Button, Input, Progress, TopBar } from '../design-system/components';

export default function Screen54TrainerGradingInprogress() {
  return (
    <Screen name="54-trainer-grading-inprogress" minHeight={793} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-41px] top-[calc(500px+var(--dt))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[10px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تقييم المشروع 3']}
        a={[
          [
            when([eq(ref('nav/grading-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/grading-from'), 'camp'), [go('50b-trainer-bootcamp-default', 'back')]], [true, []]),
            when([eq(ref('nav/grading-from'), 'record'), [go('51-trainer-traineerecord-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">قيّمت 2 من 12</p>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">20 متدربًا</p>
          </div>
          <Progress v="15" className="relative w-full h-[8px] shrink-0" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-full">
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
              بانتظار التقييم
            </p>
          </div>
          <Tap
            className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full"
            on={[go('54b-trainer-grading-graded', 'none')]}
          >
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
              تم التقييم
            </p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full"
            on={[go('54c-trainer-grading-notsubmitted', 'none')]}
          >
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">لم يسلّم</p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['خ']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">خالد الدوسري</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">سُلّم اليوم، 8:40 ص</p>
            </div>
            <div className="relative w-[80px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
              <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">من 100</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['س']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">سارة الحربي</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">سُلّم أمس، 10:15 م</p>
            </div>
            <div className="relative w-[80px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
              <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">من 100</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ن']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">ناصر الغامدي</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">سُلّم أمس، 6:02 م</p>
            </div>
            <div className="relative w-[80px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
              <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">من 100</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ش']} />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">شهد العتيبي</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                النموذج الأولي - شهد.pdf
              </p>
            </div>
            <Button
              v="soft-default-compact"
              className="relative w-[72px] shrink-0 min-h-[44px]"
              t={['فتح']}
              a={[
                [set('toast/title', 'نفتح لك الملف'), set('toast/body', 'تلقاه في صفحة جديدة.'), open('00c-shared-toastoverlay', 'fade')],
              ]}
            />
          </div>
          <Input v="focused" className="relative w-full shrink-0" t={['الدرجة من 100', '54|الدرجة من 100|94', '94', 'الدرجة من 100']} />
          <Input
            v="filled"
            className="relative w-full shrink-0"
            t={[
              'ملاحظة للمتدربة',
              '54|ملاحظة للمتدربة|رحلة واضحة ومكتملة، انتبهي لتباين النصوص.',
              'رحلة واضحة ومكتملة، انتبهي لتباين النصوص.',
              'ملاحظة للمتدربة',
            ]}
          />
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['نشر']}
          a={[[go('54d-trainer-grading-publishconfirm', 'fade')]]}
        />
        <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
          يصل إشعار إلى المتدربين عند النشر.
        </p>
      </div>
    </Screen>
  );
}
