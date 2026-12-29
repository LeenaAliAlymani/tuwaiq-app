/** 48f-Parent-RegisterChild-Step1 — Figma 778:18879 */
import { Art, Screen, StatusBarSpace, Swap, Tap, Value } from '../ui';
import { change, go, set } from '../lib/actions';
import { Button, FormSteps, Input, TopBar } from '../design-system/components';

export default function Screen48fParentRegisterchildStep1() {
  return (
    <Screen name="48f-parent-registerchild-step1" minHeight={718} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تسجيل نورة']}
        a={[[go('48-parent-registerchild-default', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <FormSteps v="1" className="relative w-full shrink-0" t={['الخطوة 1 من 2']} />
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">بيانات التواصل</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            عبّأناها من حساب نورة. راجعها وعدّل ما تغيّر.
          </p>
        </div>
        <Input
          v="filled"
          className="relative w-full shrink-0"
          t={['الاسم الكامل', '48|الاسم الكامل|نورة العمري', 'نورة العمري', 'الاسم الكامل']}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start">
          <Input v="filled" className="relative flex-1 min-w-0" t={['رقم الجوال', '48|رقم الجوال|551234567', '551234567', 'رقم الجوال']} />
          <div className="relative shrink-0 flex flex-col items-end pt-[28px]">
            <Swap
              id={'48f-parent-registerchild-step1/778:18892'}
              set="country-code"
              init="الحالة=مغلق"
              className="relative w-[92px] h-[48px] shrink-0"
              on={[change('country-code', 'الحالة=مفتوح')]}
            >
              <Tap className="relative w-[92px] h-[48px] shrink-0" on={[change('country-code', 'الحالة=مفتوح')]}>
                <div className="absolute left-[0px] w-[92px] top-[0px] h-[48px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
                    <Value of="phone/code" />
                  </p>
                  <Art name="chevron-down" className="relative text-icon-default" />
                </div>
              </Tap>
            </Swap>
          </div>
        </div>
        <Input
          v="filled"
          className="relative w-full shrink-0"
          t={['بريد ولي الأمر', '48|بريد ولي الأمر|abdullah@example.com', 'abdullah@example.com', 'بريد ولي الأمر']}
        />
        <Input
          v="filled-2"
          className="relative w-full shrink-0"
          t={['المرحلة الدراسية', '48|المرحلة الدراسية|ثانوي', 'ثانوي', 'المرحلة الدراسية']}
        />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['حفظ ومتابعة']}
          a={[[set('form/consent', 'Off'), set('form/submit-state', 'Disabled'), go('48g-parent-registerchild-review', 'forward')]]}
        />
        <Button
          v="text-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['الإكمال لاحقًا']}
          a={[[go('44-shared-home-default', 'back')]]}
        />
      </div>
    </Screen>
  );
}
