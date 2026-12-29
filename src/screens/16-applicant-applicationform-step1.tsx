/** 16-Applicant-ApplicationForm-Step1 — Figma 165:1383 */
import { Art, Screen, StatusBarSpace, Swap, Tap, Value } from '../ui';
import { change, go, ref, when, eq, validPhone } from '../lib/actions';
import { Button, FormSteps, Input, TopBar } from '../design-system/components';

export default function Screen16ApplicantApplicationformStep1() {
  return (
    <Screen name="16-applicant-applicationform-step1" minHeight={718} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['التسجيل']}
        a={[
          [
            when([eq(ref('nav/form-from'), 'details'), [go('13-visitor-activitydetails-open', 'back')]], [true, []]),
            when([eq(ref('nav/form-from'), 'exec'), [go('60-executive-programdetails-registration-assumption', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <FormSteps v="1" className="relative w-full shrink-0" t={['الخطوة 1 من 2']} />
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">بيانات التواصل</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            عبّأناها من حسابك. راجعها وعدّل ما تغيّر.
          </p>
        </div>
        <Input
          v="filled"
          className="relative w-full shrink-0"
          t={['الاسم الكامل', '16|الاسم الكامل|شهد العتيبي', 'شهد العتيبي', 'الاسم الكامل']}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start">
          <Input v="filled" className="relative flex-1 min-w-0" t={['رقم الجوال', '16|رقم الجوال|550123456', '550123456', 'رقم الجوال']} />
          <div className="relative shrink-0 flex flex-col items-end pt-[28px]">
            <Swap
              id={'16-applicant-applicationform-step1/598:29447'}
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
          t={['البريد الإلكتروني', '16|البريد الإلكتروني|shahad@example.com', 'shahad@example.com', 'البريد الإلكتروني']}
        />
        <Input
          v="filled-2"
          className="relative w-full shrink-0"
          t={['المؤهل العلمي', '16|المؤهل العلمي|بكالوريوس', 'بكالوريوس', 'المؤهل العلمي']}
        />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['حفظ ومتابعة']}
          a={[
            [
              when(
                [validPhone('16|رقم الجوال|550123456', '550123456'), [go('18-applicant-review-default', 'forward')]],
                [true, [go('17-applicant-applicationform-error', 'fade')]],
              ),
            ],
          ]}
        />
        <Button
          v="text-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['الإكمال لاحقًا']}
          a={[
            [
              when([eq(ref('user/home'), 'guest'), [go('09-guest-home', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          ]}
        />
      </div>
    </Screen>
  );
}
