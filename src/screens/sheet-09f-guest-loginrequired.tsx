/** Overlay / 09f-Guest-LoginRequired — Figma 852:37112 */
import { Art, Screen, Tap } from '../ui';
import { go, swap, close, set, when, ref, eq } from '../lib/actions';
import { ArtLoadError, Button } from '../design-system/components';

export default function ScreenSheet09fGuestLoginrequired() {
  return (
    <Screen name="sheet-09f-guest-loginrequired" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">سجّل دخولك للمتابعة</p>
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
            <div className="relative w-full shrink-0 flex justify-center items-start overflow-hidden">
              <ArtLoadError v="default" className="relative w-[240px] shrink-0 h-[168px]" />
            </div>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              تحتاج حسابًا في طويق لاستخدام هذه الخدمة. سجّل دخولك، أو أنشئ حسابًا جديدًا في دقائق.
            </p>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
            <Button
              v="primary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['تسجيل الدخول']}
              a={[[set('nav/after-login', ref('nav/login-from')), go('07-login-default', 'fade')]]}
            />
            <Button
              v="secondary-default-full"
              className="relative w-full min-h-[48px] shrink-0"
              t={['ليس الآن']}
              a={[
                [
                  when([eq(ref('nav/login-from'), 'discover'), [go('10-visitor-activities-all', 'fade')]], [true, []]),
                  when([eq(ref('nav/login-from'), 'details'), [go('13-visitor-activitydetails-open', 'fade')]], [true, []]),
                  when([eq(ref('nav/login-from'), 'details-closed'), [go('13b-visitor-activitydetails-closed', 'fade')]], [true, []]),
                  when([eq(ref('nav/login-from'), 'exhibition'), [go('15b-shared-exhibition-details', 'fade')]], [true, []]),
                  when([eq(ref('nav/login-from'), 'guest-home'), [go('09-guest-home', 'fade')]], [true, []]),
                  when([eq(ref('nav/login-from'), 'personal-home'), [go('09c-visitor-home-personalized', 'fade')]], [true, []]),
                  when([eq(ref('nav/login-from'), 'no-results'), [go('12-visitor-activities-noresults', 'fade')]], [true, []]),
                  when([eq(ref('nav/login-from'), 'switcher'), [swap('sheet-44b-parent-accountswitcher-sheet', 'sheet')]], [true, []]),
                ],
              ]}
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
