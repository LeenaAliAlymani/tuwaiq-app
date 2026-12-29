/** 08-Register-Details — Figma 449:25917 */
import { Art, Screen, Swap, Tap, TextField, Value } from '../ui';
import { change, go } from '../lib/actions';
import { MButton, MInput, MTopBar } from '../design-system/components';

export default function Screen08RegisterDetails() {
  return (
    <Screen name="08-register-details" minHeight={707} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['إنشاء حساب']}
        a={[[go('07-login-default', 'back')]]}
      />
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <MButton v="primary" className="relative w-full min-h-[48px] shrink-0" t={['متابعة']} a={[[go('08a-register-verify', 'fade')]]} />
        <Tap
          className="relative min-h-[44px] shrink-0 flex gap-[6px] justify-end items-center overflow-hidden"
          on={[go('07-login-default', 'fade')]}
        >
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">لديك حساب؟</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">تسجيل الدخول</p>
        </Tap>
      </div>
      <div className="absolute inset-x-0 top-[calc(126px+var(--dt))] flex flex-col gap-[14px] items-start pr-[22px] pl-[22px] overflow-hidden">
        <div className="relative w-full h-[6px] shrink-0 flex gap-[6px] justify-end items-center">
          <div className="relative flex-1 min-w-0 h-[6px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[6px] bg-surface-disabled rounded-full" />
          <div className="relative flex-1 min-w-0 h-[6px] bg-surface-disabled rounded-full" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">الخطوة 1 من 3</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">عرّفنا عليك</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            <span className="text-[14px] font-normal leading-[20px] text-text-secondary">نستخدم بياناتك للتسجيل في المعسكرات والبرامج</span>
            <span className="font-plex text-[14px] font-normal leading-[20px] text-text-secondary">.</span>
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">الاسم الكامل</p>
          <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <Art name="users-20" className="relative text-icon-default" />
            <TextField
              id={'08|الاسم الكامل|شهد العتيبي'}
              value={'شهد العتيبي'}
              label={'الاسم الكامل'}
              className="text-right text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
        <MInput
          v="filled-2"
          className="relative w-full shrink-0"
          t={['رقم الهوية / الإقامة', '08|رقم الهوية / الإقامة|1098765432', '1098765432', 'رقم الهوية / الإقامة']}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">رقم الجوال</p>
            <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <Art name="phone" className="relative text-icon-default" />
              <TextField
                id={'08|رقم الجوال|550123456'}
                value={'550123456'}
                label={'رقم الجوال'}
                className="text-right font-plex text-[16px] font-normal leading-[24px]"
              />
            </div>
          </div>
          <div className="relative shrink-0 flex flex-col items-end pt-[28px]">
            <Swap
              id={'08-register-details/598:29440'}
              set="country-code-large"
              init="الحالة=مغلق"
              className="relative w-[92px] h-[56px] shrink-0"
              on={[change('country-code-large', 'الحالة=مفتوح')]}
            >
              <Tap className="relative w-[92px] h-[56px] shrink-0" on={[change('country-code-large', 'الحالة=مفتوح')]}>
                <div className="absolute left-[0px] w-[92px] top-[0px] h-[56px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
                    <Value of="phone/code" />
                  </p>
                  <Art name="chevron-down" className="relative text-icon-default" />
                </div>
              </Tap>
            </Swap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
            البريد الإلكتروني
          </p>
          <div className="relative w-full min-h-[56px] shrink-0 flex gap-[10px] justify-end items-center pr-[16px] pl-[16px] bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <Art name="mail" className="relative text-icon-default" />
            <TextField
              id={'08|البريد الإلكتروني|shahad@example.com'}
              value={'shahad@example.com'}
              label={'البريد الإلكتروني'}
              className="text-right font-plex text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
