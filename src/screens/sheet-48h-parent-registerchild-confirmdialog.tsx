/** Overlay / 48h-Parent-RegisterChild-ConfirmDialog — Figma 852:36702 */
import { say } from '../app/people';
import { Art, Screen, Tap } from '../ui';
import { close, go } from '../lib/actions';
import { Button } from '../design-system/components';

export default function ScreenSheet48hParentRegisterchildConfirmdialog() {
  return (
    <Screen name="sheet-48h-parent-registerchild-confirmdialog" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">
            {say('إرسال طلب نورة؟')}
          </p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[close()]}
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
              {say('لن تتمكن من تعديل بيانات نورة بعد الإرسال. يمكنك سحب التسجيل من صفحة تسجيلاتها.')}
            </p>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
            <Button
              v="primary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['إرسال الطلب']}
              a={[[go('48i-parent-registerchild-success', 'fade')]]}
            />
            <Button v="secondary-default-full" className="relative w-full min-h-[48px] shrink-0" t={['مراجعة']} a={[[close()]]} />
          </div>
        </div>
      </div>
    </Screen>
  );
}
