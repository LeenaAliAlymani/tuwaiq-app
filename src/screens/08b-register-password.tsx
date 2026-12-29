/** 08b-Register-Password — Figma 449:25955 */
import { After, Screen, Swap, Tap } from '../ui';
import { change, go, ref, set, when, eq } from '../lib/actions';
import { MInput, MPasswordRule, MTopBar } from '../design-system/components';

export default function Screen08bRegisterPassword() {
  return (
    <Screen name="08b-register-password" minHeight={641} className="bg-surface-canvas">
      <MTopBar
        v="none-2"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        t={['كلمة المرور']}
        a={[[go('08a-register-verify', 'back')]]}
      />
      <div className="absolute inset-x-0 top-[calc(126px+var(--dt))] flex flex-col gap-[14px] items-start pr-[22px] pl-[22px] overflow-hidden">
        <div className="relative w-full h-[6px] shrink-0 flex gap-[6px] justify-end items-center">
          <div className="relative flex-1 min-w-0 h-[6px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[6px] bg-action-primary rounded-full" />
          <div className="relative flex-1 min-w-0 h-[6px] bg-action-primary rounded-full" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">الخطوة 3 من 3</p>
          <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">اختر كلمة مرور</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            تستخدمها مع رقم الهوية أو الإقامة لتسجيل الدخول.
          </p>
        </div>
        <MInput
          v="filled-3"
          className="relative w-full shrink-0"
          t={['كلمة المرور', '08|كلمة المرور|••••••••••', '••••••••••', 'كلمة المرور']}
        />
        <MInput
          v="filled-3"
          className="relative w-full shrink-0"
          t={['تأكيد كلمة المرور', '08|تأكيد كلمة المرور|••••••••••', '••••••••••', 'تأكيد كلمة المرور']}
        />
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pb-[14px] pr-[4px] pl-[14px] rounded-[16px] overflow-hidden">
          <MPasswordRule v="met" className="relative shrink-0" t={['8 أحرف على الأقل']} />
          <MPasswordRule v="met" className="relative shrink-0" t={['رقم واحد على الأقل']} />
          <Swap
            id={'08b-register-password/449:25969'}
            set="modern-password-rule"
            init="State=Unmet"
            t={{ التسمية: 'حرف كبير وحرف صغير' }}
            className="relative shrink-0"
          >
            <div className="relative shrink-0 flex gap-[8px] justify-end items-center">
              <After seconds={1.5} on={[change('modern-password-rule', 'State=Met')]} />
              <div className="relative w-[18px] shrink-0 h-[18px] flex justify-center items-center rounded-[5px] overflow-hidden">
                <div className="relative w-[6px] shrink-0 h-[6px] bg-border-strong rounded-full" />
              </div>
              <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
                حرف كبير وحرف صغير
              </p>
            </div>
          </Swap>
        </div>
        <Swap
          id={'08b-register-password/449:25970'}
          set="modern-checkbox"
          init="Checked=Off"
          bind={{ Checked: 'register/agree' }}
          t={{ التسمية: 'أوافق على الشروط والأحكام وسياسة الخصوصية' }}
          className="relative w-[120px] min-h-[44px] shrink-0"
          on={[
            when(
              [eq(ref('register/agree'), 'On'), [set('register/agree', 'Off'), set('register/create-button', 'Disabled')]],
              [true, [set('register/agree', 'On'), set('register/create-button', 'Primary')]],
            ),
          ]}
        >
          <Tap
            className="relative w-[120px] min-h-[44px] shrink-0 flex gap-[10px] justify-start items-center"
            on={[
              when(
                [eq(ref('register/agree'), 'On'), [set('register/agree', 'Off'), set('register/create-button', 'Disabled')]],
                [true, [set('register/agree', 'On'), set('register/create-button', 'Primary')]],
              ),
            ]}
          >
            <div className="relative w-[22px] shrink-0 h-[22px] flex justify-center items-center bg-surface-elevated rounded-[7px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-primary">
              أوافق على الشروط والأحكام وسياسة الخصوصية
            </p>
          </Tap>
        </Swap>
      </div>
      <div className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[10px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-canvas overflow-hidden">
        <Swap
          id={'08b-register-password/449:25972'}
          set="modern-button"
          init="Type=Disabled"
          bind={{ Type: 'register/create-button' }}
          t={{ النص: 'إنشاء الحساب' }}
          className="relative w-full min-h-[48px] shrink-0"
          on={[when([eq(ref('register/agree'), 'On'), [go('08c-register-success', 'fade')]], [true, []])]}
        >
          <Tap
            className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center bg-surface-disabled rounded-[16px]"
            on={[when([eq(ref('register/agree'), 'On'), [go('08c-register-success', 'fade')]], [true, []])]}
          >
            <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
              إنشاء الحساب
            </p>
          </Tap>
        </Swap>
      </div>
    </Screen>
  );
}
