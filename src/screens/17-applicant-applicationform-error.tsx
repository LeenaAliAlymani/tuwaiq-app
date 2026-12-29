/** 17-Applicant-ApplicationForm-Error — Figma 165:1457 */
import { Art, Screen, StatusBarSpace, Swap, Tap, TextField, Value } from '../ui';
import { change, go, validPhone, when } from '../lib/actions';
import { Button, FormSteps, Input, TopBar } from '../design-system/components';

export default function Screen17ApplicantApplicationformError() {
  return (
    <Screen name="17-applicant-applicationform-error" minHeight={756} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['التسجيل']}
        a={[[go('16-applicant-applicationform-step1', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <FormSteps v="1" className="relative w-full shrink-0" t={['الخطوة 1 من 2']} />
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">بيانات التواصل</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-error">بقي حقل واحد يحتاج تعديلًا.</p>
        </div>
        <Input
          v="filled"
          className="relative w-full shrink-0"
          t={['الاسم الكامل', '17|الاسم الكامل|شهد العتيبي', 'شهد العتيبي', 'الاسم الكامل']}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">رقم الجوال</p>
            <div
              className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-text-error overflow-hidden"
              style={{ boxShadow: '0px 0px 0px 1px var(--text-error)' }}
            >
              <TextField
                id={'16|رقم الجوال|550123456'}
                value={'55012345'}
                label={'رقم الجوال'}
                className="text-right text-[16px] font-normal leading-[24px]"
              />
            </div>
            <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center">
              <Art name="alert-16" className="relative text-text-error" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-error">
                ينقصه رقم واحد. مثال: 550123456
              </p>
            </div>
          </div>
          <div className="relative shrink-0 flex flex-col items-end pt-[28px]">
            <Swap
              id={'17-applicant-applicationform-error/598:29456'}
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
          t={['البريد الإلكتروني', '17|البريد الإلكتروني|shahad@example.com', 'shahad@example.com', 'البريد الإلكتروني']}
        />
        <Input
          v="filled-2"
          className="relative w-full shrink-0"
          t={['المؤهل العلمي', '17|المؤهل العلمي|بكالوريوس', 'بكالوريوس', 'المؤهل العلمي']}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-success rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-text-success">
          <Art name="circle-check-20" className="relative text-text-success" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
            حفظنا إجاباتك، ولن تعيد كتابتها.
          </p>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['حفظ ومتابعة']}
          a={[[when([validPhone('16|رقم الجوال|550123456', '55012345'), [go('18-applicant-review-default', 'forward')]])]]}
        />
      </div>
    </Screen>
  );
}
