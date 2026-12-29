/** 54d-Trainer-Grading-PublishConfirm — Figma 493:27351 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, set } from '../lib/actions';
import { Avatar, Button, Input, Progress, TopBar } from '../design-system/components';

export default function Screen54dTrainerGradingPublishconfirm() {
  return (
    <Screen name="54d-trainer-grading-publishconfirm" minHeight={471} className="bg-surface-base">
      <div className="absolute inset-x-0 inset-y-0 flex flex-col items-start bg-surface-base overflow-hidden">
        <Art name="pixel-stairs" className="absolute right-[-41px] top-[calc(500px+var(--dt))] text-art-sky opacity-[0.7]" />
        <Art name="pixel-wave" className="absolute left-[10px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
        <StatusBarSpace />
        <TopBar
          v="none"
          className="relative w-full min-h-[56px] shrink-0"
          t={['تقييم المشروع 3']}
          a={[[go('50b-trainer-bootcamp-default', 'back')]]}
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
            <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full">
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">
                تم التقييم
              </p>
            </div>
            <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full">
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">لم يسلّم</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['خ']} />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">خالد الدوسري</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">سُلّم اليوم، 8:40 ص</p>
              </div>
              <div className="relative w-[80px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
                <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
                  من 100
                </p>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['س']} />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">سارة الحربي</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">سُلّم أمس، 10:15 م</p>
              </div>
              <div className="relative w-[80px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
                <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
                  من 100
                </p>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ن']} />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">ناصر الغامدي</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">سُلّم أمس، 6:02 م</p>
              </div>
              <div className="relative w-[80px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
                <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
                  من 100
                </p>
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
              <Button v="soft-default-compact-2" className="relative w-[72px] shrink-0 min-h-[44px]" t={['فتح']} />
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
          <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={['نشر']} />
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
            يصل إشعار إلى المتدربين عند النشر.
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.6]" />
      <div className="absolute left-[33px] right-[34px] top-[calc(318px+var(--dt))] flex flex-col gap-[20px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-surface-sheet rounded-[24px]">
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
