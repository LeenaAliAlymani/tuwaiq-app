/** 48h-Parent-RegisterChild-ConfirmDialog — Figma 778:18954 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { back, go, ref, set, when, eq } from '../lib/actions';
import { Button, FormSteps, TopBar } from '../design-system/components';

export default function Screen48hParentRegisterchildConfirmdialog() {
  return (
    <Screen name="48h-parent-registerchild-confirmdialog" size="wide" className="bg-surface-base">
      <div className="absolute inset-x-0 inset-y-0 flex flex-col items-start bg-surface-base overflow-hidden">
        <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
        <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
        <StatusBarSpace />
        <TopBar
          v="none"
          className="relative w-full min-h-[56px] shrink-0"
          t={['مراجعة التسجيل']}
          a={[[go('48f-parent-registerchild-step1', 'back')]]}
        />
        <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
          <FormSteps v="3" className="relative w-full shrink-0" t={['الخطوة 2 من 2']} />
          <div className="relative w-full shrink-0 card-cell flex flex-col gap-[4px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
              <Art name="chart-48" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  معسكر هندسة تطبيقات الذكاء الاصطناعي
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  يبدأ الأحد 10 يناير، الرياض
                </p>
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الفترة</p>
              <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">من 10 يناير، 4 أسابيع</p>
            </div>
            <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">نمط الحضور</p>
              <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">حضوري، الرياض</p>
            </div>
            <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الأيام</p>
              <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">الأحد إلى الخميس</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 card-cell flex flex-col items-start pt-[4px] pb-[12px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] justify-start items-center">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">بيانات التواصل</p>
              <Art name="pencil" className="relative text-text-action" />
            </div>
            <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الاسم</p>
              <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">نورة العمري</p>
            </div>
            <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الجوال</p>
              <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">0551234567</p>
            </div>
            <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
                بريد ولي الأمر
              </p>
              <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">abdullah@example.com</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 card-cell flex flex-col items-start pt-[4px] pb-[12px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] justify-start items-center">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المرحلة والخبرة</p>
              <Art name="pencil" className="relative text-text-action" />
            </div>
            <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">المرحلة</p>
              <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">ثانوي</p>
            </div>
            <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">المستوى</p>
              <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">مبتدئ</p>
            </div>
          </div>
          <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
        </div>
        <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <Tap
            className="relative w-full shrink-0 min-h-[44px] flex gap-[12px] justify-start items-center"
            on={[
              when(
                [eq(ref('form/consent'), 'On'), [set('form/consent', 'Off'), set('form/submit-state', 'Disabled')]],
                [true, [set('form/consent', 'On'), set('form/submit-state', 'Default')]],
              ),
            ]}
          >
            <Swap
              id={'48h-parent-registerchild-confirmdialog/778:19008'}
              set="selector"
              init="Kind=Checkbox, State=Off"
              bind={{ State: 'form/consent' }}
              className="relative w-[24px] shrink-0 h-[24px]"
            >
              <div className="relative w-[24px] shrink-0 h-[24px] bg-surface-base rounded-[8px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden" />
            </Swap>
            <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
              أؤكد صحة بيانات نورة وتفرّغها طوال فترة المعسكر.
            </p>
          </Tap>
          <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={['إرسال الطلب']} />
        </div>
      </div>
      <Tap
        className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.6]"
        on={[go('48g-parent-registerchild-review', 'fade')]}
        label="تعتيم"
      ></Tap>
      <div
        className="absolute inset-x-0 top-[calc(463px+var(--dt))] bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px]"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">إرسال طلب نورة؟</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[back()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-end overflow-hidden">
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-base rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <Art name="cap-44" className="relative" />
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  معسكر هندسة تطبيقات الذكاء الاصطناعي
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  يبدأ الأحد 10 يناير، الرياض
                </p>
              </div>
            </div>
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
              لن تتمكن من تعديل بيانات نورة بعد الإرسال. يمكنك سحب التسجيل من صفحة تسجيلاتها.
            </p>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
            <Button
              v="primary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['إرسال الطلب']}
              a={[[go('48i-parent-registerchild-success', 'fade')]]}
            />
            <Button
              v="secondary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['مراجعة']}
              a={[[go('48g-parent-registerchild-review', 'fade')]]}
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
