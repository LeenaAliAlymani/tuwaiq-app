/** Overlay / 64c-Shared-Settings-BusTime — Figma 852:36919 */
import { Art, Screen, Show, Swap, Tap, Value } from '../ui';
import { close, mode, ref, set, when, eq } from '../lib/actions';
import { Button } from '../design-system/components';

export default function ScreenSheet64cSharedSettingsBustime() {
  return (
    <Screen name="sheet-64c-shared-settings-bustime" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">اختر الوقت</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[close()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-start">
            <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[32px] text-text-action">
              <Value of="bus/picked" />
            </p>
            <Swap
              id={'sheet-64c-shared-settings-bustime/I852:36922;833:2659;1054:37276'}
              set="modern-segmented"
              init="Selected=1"
              bind={{ Selected: 'bus-period:segment/selected' }}
              t={{ 'التسمية 2': 'مساءً', 'التسمية 1': 'صباحًا' }}
              className="relative w-full min-h-[48px] shrink-0"
            >
              <div className="relative w-full min-h-[48px] shrink-0 flex gap-[4px] justify-end items-start pt-[2px] pb-[2px] pr-[4px] pl-[4px] bg-surface-disabled rounded-[16px]">
                <Tap
                  className="relative flex-1 min-w-0 self-stretch flex justify-center items-center bg-surface-elevated rounded-[12px] overflow-hidden"
                  style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                  on={[mode('bus-period', '1054:9')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">صباحًا</p>
                </Tap>
                <Tap
                  className="relative flex-1 min-w-0 self-stretch flex justify-center items-center rounded-[12px] overflow-hidden"
                  on={[mode('bus-period', '1054:10')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">مساءً</p>
                </Tap>
              </div>
            </Swap>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
              <Show when="bus-period:show/am">
                <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
                  <Tap
                    className="relative flex-1 min-w-0 min-h-[48px] flex justify-center items-center bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                    on={[set('bus/picked', '6:00 ص')]}
                  >
                    <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">6:00 ص</p>
                  </Tap>
                  <Tap
                    className="relative flex-1 min-w-0 min-h-[48px] flex justify-center items-center bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                    on={[set('bus/picked', '7:00 ص')]}
                  >
                    <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">7:00 ص</p>
                  </Tap>
                  <Tap
                    className="relative flex-1 min-w-0 min-h-[48px] flex justify-center items-center bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                    on={[set('bus/picked', '8:00 ص')]}
                  >
                    <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">8:00 ص</p>
                  </Tap>
                </div>
              </Show>
              <Show when="bus-period:show/am">
                <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
                  <Tap
                    className="relative flex-1 min-w-0 min-h-[48px] flex justify-center items-center bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                    on={[set('bus/picked', '9:00 ص')]}
                  >
                    <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">9:00 ص</p>
                  </Tap>
                  <Tap
                    className="relative flex-1 min-w-0 min-h-[48px] flex justify-center items-center bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                    on={[set('bus/picked', '10:00 ص')]}
                  >
                    <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">10:00 ص</p>
                  </Tap>
                  <Tap
                    className="relative flex-1 min-w-0 min-h-[48px] flex justify-center items-center bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                    on={[set('bus/picked', '11:00 ص')]}
                  >
                    <p className="flex-1 min-w-0 text-center text-[16px] font-normal leading-[24px] text-text-primary">11:00 ص</p>
                  </Tap>
                </div>
              </Show>
            </div>
            <Button
              v="primary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['حفظ الوقت']}
              a={[
                [
                  when([eq(ref('bus/editing'), 'from'), [set('bus/from', ref('bus/picked'))]], [true, [set('bus/to', ref('bus/picked'))]]),
                  close(),
                ],
              ]}
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
