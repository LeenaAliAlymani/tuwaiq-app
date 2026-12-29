/** 44c-Parent-UnlinkDependent-Confirm — Figma 692:19687 */
import { Art, Screen, Tap, Value } from '../ui';
import { back, close, ref, set, swap, when, eq } from '../lib/actions';
import { Button } from '../design-system/components';

export default function Screen44cParentUnlinkdependentConfirm() {
  return (
    <Screen name="44c-parent-unlinkdependent-confirm" minHeight={340} className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.6]" on={[close()]} label="تعتيم"></Tap>
      <div
        className="absolute inset-x-0 top-[calc(473px+var(--dt))] bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px]"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">فصل الحساب</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[back()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start">
            <Art name="unlink-56" className="relative" />
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              <Value of="dependent/unlink-title" />
            </p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              <Value of="dependent/unlink-body" />
            </p>
            <Button
              v="danger-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['نعم، افصل الحساب']}
              a={[
                [
                  when(
                    [
                      eq(ref('dependent/unlink-target'), 'fahad'),
                      [
                        set('dependent/fahad-linked', false),
                        set('toast/title', 'تم فصل حساب فهد'),
                        set('toast/body', 'يمكنك إضافته من جديد في أي وقت.'),
                      ],
                    ],
                    [
                      true,
                      [
                        set('dependent/noura-linked', false),
                        set('toast/title', 'تم فصل حساب نورة'),
                        set('toast/body', 'يمكنك إضافتها من جديد في أي وقت.'),
                      ],
                    ],
                  ),
                  swap('00c-shared-toastoverlay', 'none'),
                ],
              ]}
            />
            <Button v="primary-default-full" className="relative w-full min-h-[48px] shrink-0" t={['إلغاء']} a={[[close()]]} />
          </div>
        </div>
      </div>
    </Screen>
  );
}
