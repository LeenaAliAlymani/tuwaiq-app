/** Overlay / 63f2-Profile-Initiative-Details — Figma 852:37064 */
import { Art, Screen, Tap, Value } from '../ui';
import { close } from '../lib/actions';
import { Button } from '../design-system/components';

export default function ScreenSheet63f2ProfileInitiativeDetails() {
  return (
    <Screen name="sheet-63f2-profile-initiative-details" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">تفاصيل المبادرة</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[close()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pb-[40px] overflow-hidden">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              <Value of="initiative/title" />
            </p>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-base rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">النوع</p>
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  <Value of="initiative/type" />
                </p>
              </div>
              <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الحالة</p>
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  <Value of="initiative/status" />
                </p>
              </div>
              <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">المدة</p>
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  <Value of="initiative/duration" />
                </p>
              </div>
              <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
                  تاريخ التسجيل
                </p>
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  <Value of="initiative/date" />
                </p>
              </div>
            </div>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              <Value of="initiative/note" />
            </p>
            <Button v="primary-default-full" className="relative w-full min-h-[48px] shrink-0" t={['تمام']} a={[[close()]]} />
          </div>
        </div>
      </div>
    </Screen>
  );
}
