/** Overlay / 18b-Applicant-Review-ConfirmDialog — Figma 852:36289 */
import { registerCurrent, useActivity } from '../app/activity';
import { Art, Screen, Tap } from '../ui';
import { call, close, go, set } from '../lib/actions';
import { Button } from '../design-system/components';

export default function ScreenSheet18bApplicantReviewConfirmdialog() {
  const a = useActivity();
  return (
    <Screen name="sheet-18b-applicant-review-confirmdialog" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">إرسال الطلب؟</p>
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
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{a.title}</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  يبدأ {a.date}، {a.mode === 'حضوري' ? 'الرياض' : 'عن بعد'}
                </p>
              </div>
            </div>
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
              لن تتمكن من تعديل بياناتك بعد الإرسال. يمكنك سحب التسجيل من صفحة تسجيلاتك.
            </p>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
            <Button
              v="primary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['إرسال الطلب']}
              a={[
                [
                  call(registerCurrent),
                  set('form/consent', 'Off'),
                  set('form/submit-state', 'Disabled'),
                  go('19-applicant-submission-success', 'fade'),
                ],
              ]}
            />
            <Button v="secondary-default-full" className="relative w-full min-h-[48px] shrink-0" t={['مراجعة']} a={[[close()]]} />
          </div>
        </div>
      </div>
    </Screen>
  );
}
