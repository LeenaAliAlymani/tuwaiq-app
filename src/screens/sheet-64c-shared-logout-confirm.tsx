/** Overlay / 64c-Shared-Logout-Confirm — Figma 852:36997 */
import { Art, Screen, Tap } from '../ui';
import { close, go } from '../lib/actions';
import { Button } from '../design-system/components';

export default function ScreenSheet64cSharedLogoutConfirm() {
  return (
    <Screen name="sheet-64c-shared-logout-confirm" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">تسجيل الخروج</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[close()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-center">
            <Art name="log-out-56" className="relative" />
            <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">هل تريد تسجيل الخروج؟</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
              ستحتاج إلى تسجيل الدخول من جديد للوصول إلى حسابك. بياناتك وتقدّمك تبقى محفوظة.
            </p>
            <Button
              v="danger-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['نعم، سجّل الخروج']}
              a={[[go('07-login-default', 'fade')]]}
            />
            <Button v="primary-default-full" className="relative w-full min-h-[48px] shrink-0" t={['إلغاء']} a={[[close()]]} />
          </div>
        </div>
      </div>
    </Screen>
  );
}
