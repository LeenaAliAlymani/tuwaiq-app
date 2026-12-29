/** 07b-Login-Loading — Figma 449:25871 */
import { useEffect, useRef } from 'react';
import { current, goTo, useNav } from '../app/navigation';
import { Art, After, Screen, Swap, TextField, img } from '../ui';
import { change, open, set } from '../lib/actions';
import { MCheckbox, MDivider } from '../design-system/components';

const SLUG = '07b-login-loading';

export default function Screen07bLoginLoading() {
  // إغلاق نافذة بصمة الوجه بدون اختيار يعني «لاحقًا»: نكمل إلى الرئيسية بدل البقاء على التحميل
  const { overlays } = useNav();
  const sheetShown = useRef(false);
  useEffect(() => {
    if (overlays.length) sheetShown.current = true;
    else if (sheetShown.current && current() === SLUG) goTo('23-trainee-home-default', 'fade');
  }, [overlays.length]);
  return (
    <Screen name="07b-login-loading" minHeight={793} className="bg-surface-canvas">
      <After seconds={1.5} on={[set('nav/faceid-from', 'login'), open('sheet-07e-login-enablefaceid-sheet', 'sheet')]} />
      <div
        className="absolute inset-x-0 top-0 h-[340px] bleed-media overflow-hidden"
        style={{ background: `url(${img('academy-campus')}) center / cover no-repeat` }}
      >
        <div
          className="absolute inset-x-0 top-[0px] bottom-[0px]"
          style={{ background: 'linear-gradient(180deg, #291a6b40 0%, #291a6bf2 100%)' }}
        />
      </div>
      <Art name="logo-horizontal" className="absolute right-[24px] top-[calc(72px+var(--dt))] text-text-on-action" />
      <p className="absolute right-[24px] w-[179px] top-[calc(202px+var(--dt))] h-[32px] text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-on-action">
        أهلًا بك في طويق
      </p>
      <p className="absolute right-[24px] w-[241px] top-[calc(240px+var(--dt))] h-[20px] text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-on-action">
        سجّل دخولك وكمّل رحلتك من حيث وقفت.
      </p>
      <div className="absolute inset-x-0 top-[calc(286px+var(--dt))] bottom-0 flex flex-col gap-[16px] items-start pt-[26px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start opacity-[0.55]">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
            رقم الهوية أو الإقامة أو البريد
          </p>
          <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <Art name="users-20" className="relative text-icon-default" />
            <TextField
              id={'07|رقم الهوية أو الإقامة أو البريد'}
              value={'1098765432'}
              label={'رقم الهوية أو الإقامة أو البريد'}
              className="text-right font-plex text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start opacity-[0.55]">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">كلمة المرور</p>
          <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <Art name="eye" className="relative text-icon-default" />
            <TextField
              id={'07|كلمة المرور'}
              value={'••••••••••'}
              label={'كلمة المرور'}
              className="text-right text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex justify-between items-center opacity-[0.55] overflow-hidden">
          <MCheckbox v="on" className="relative w-[120px] shrink-0 min-h-[44px]" t={['تذكّرني']} />
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
            نسيت كلمة المرور؟
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
          <div className="relative flex-1 min-w-0 min-h-[56px] flex gap-[10px] justify-center items-center bg-action-primary rounded-[16px]">
            <div className="relative w-[20px] shrink-0 h-[20px] overflow-hidden">
              <Swap
                id={'07b-login-loading/I449:25887;598:2706'}
                set="loader"
                init="الدوران=0"
                className="absolute left-[0px] w-[20px] top-[0px] bottom-[0px]"
              >
                <div className="absolute left-[0px] w-[20px] top-[0px] bottom-[0px]">
                  <After seconds={0.18} on={[change('loader', 'الدوران=1')]} />
                  <Art name="shape-20" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action opacity-[0.3]" />
                  <Art name="shape-11" className="absolute left-[0px] top-[0px] bottom-[0px] text-text-on-action" />
                </div>
              </Swap>
            </div>
            <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
              جارٍ تسجيل الدخول…
            </p>
          </div>
          <Art name="modern-icon-button-outline" className="relative" />
        </div>
        <MDivider v="default" className="relative w-full h-[20px] shrink-0" t={['أو']} />
        <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default opacity-[0.55]">
          <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-action">المتابعة كزائر</p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[6px] justify-center items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">ليس لديك حساب؟</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">إنشاء حساب</p>
        </div>
      </div>
    </Screen>
  );
}
