/** Overlay / 44d-Shared-AccountSwitcher-Single — Figma 852:36648 */
import { Art, Screen, Tap, Value } from '../ui';
import { close, go, set, swap } from '../lib/actions';

export default function ScreenSheet44dSharedAccountswitcherSingle() {
  return (
    <Screen name="sheet-44d-shared-accountswitcher-single" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">تبديل الحساب</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start">
            <div
              className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-action-primary rounded-[16px]"
              data-camp="tuwaiq"
            >
              <Art name="users-40" className="relative" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-on-action">
                  <Value of="user/name" />
                </p>
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[4px] overflow-hidden">
                  <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[10px] pl-[10px] bg-type-camp rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-theme-blue-text">
                      الحساب الأساسي
                    </p>
                  </div>
                </div>
              </div>
              <Art name="check-28" className="relative" />
            </div>
            <div className="relative w-full shrink-0 flex flex-col items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-base rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <Tap
                className="relative w-full min-h-[52px] shrink-0 flex gap-[12px] justify-start items-center overflow-hidden"
                on={[set('nav/addchild-from', 'single'), go('45-parent-addchild-default', 'forward')]}
              >
                <Art name="user-plus-24" className="relative text-text-primary" />
                <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  إضافة تابع جديد
                </p>
              </Tap>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <Tap
                className="relative w-full min-h-[52px] shrink-0 flex gap-[12px] justify-start items-center overflow-hidden"
                on={[swap('sheet-64c-shared-logout-confirm', 'sheet')]}
              >
                <Art name="log-out" className="relative text-text-error" />
                <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">
                  تسجيل الخروج
                </p>
              </Tap>
            </div>
          </div>
        </div>
      </div>
    </Screen>
  );
}
