/** Overlay / 07e-Login-EnableFaceID-Sheet — Figma 852:36088 */
import { Art, Screen, Tap } from '../ui';
import { close, go, ref, when, eq } from '../lib/actions';
import { MButton } from '../design-system/components';

export default function ScreenSheet07eLoginEnablefaceidSheet() {
  return (
    <Screen name="sheet-07e-login-enablefaceid-sheet" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full h-[118px] shrink-0 backdrop-blur-[4px]" dir="ltr">
            <div
              className="absolute left-[calc(50%-46.81px)] w-[93.62px] top-[6.2px] h-[93.62px] bg-[#000000] rounded-[24.8px]"
              style={{ boxShadow: '0px 7.440000057220459px 45.88px 0px #00000038' }}
            />
            <Art name="face-id-symbol-43" className="absolute left-[calc(50%-21.7px)] top-[31.31px] text-[#87fa89]" />
          </div>
          <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">ادخل أسرع المرة الجاية</p>
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
            فعّل بصمة الوجه ليفتح رمز الحضور مباشرة عند البوابة، دون كلمة مرور.
          </p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-canvas rounded-[14px] overflow-hidden">
            <Art name="shield-18" className="relative text-text-success" />
            <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              بيانات وجهك تبقى على جهازك، ولا تصل إلى الأكاديمية.
            </p>
          </div>
          <MButton
            v="primary"
            className="relative w-full min-h-[48px] shrink-0"
            t={['تفعيل بصمة الوجه']}
            a={[
              [
                when(
                  [eq(ref('nav/faceid-from'), 'register'), [go('08d-register-faceid-scanning', 'fade')]],
                  [true, [go('07d-login-faceid-scanning', 'fade')]],
                ),
              ],
            ]}
          />
          <MButton
            v="ghost"
            className="relative w-full min-h-[48px] shrink-0"
            t={['لاحقًا']}
            a={[
              [
                when(
                  [eq(ref('nav/faceid-from'), 'register'), [go('05-firstlaunch-interests-selected', 'none')]],
                  [true, [go('23-trainee-home-default', 'none')]],
                ),
              ],
            ]}
          />
        </div>
      </div>
    </Screen>
  );
}
