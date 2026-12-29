/** 63d-Shared-PersonalData-Abdullah — Figma 619:28218 */
import { me, usePerson } from '../app/people';
import { clearPersonal, savePersonal } from '../app/personal';
import { Art, Screen, StatusBarSpace, Swap, Tap, Value } from '../ui';
import { call, change, go } from '../lib/actions';
import { Button, Input, TopBar } from '../design-system/components';

export default function Screen63dSharedPersonaldataAbdullah() {
  const id = me();
  const p = usePerson(id);
  return (
    <Screen name="63d-shared-personaldata-abdullah" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['البيانات الشخصية']}
        a={[[go('63-shared-profile-roleswitcher', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <Input
          v="filled"
          className="relative w-full shrink-0"
          t={['الاسم الكامل بالعربية', `63|${id}|الاسم الكامل بالعربية`, p.name, 'الاسم الكامل بالعربية']}
        />
        <Input
          v="filled"
          className="relative w-full shrink-0"
          t={['الاسم الكامل بالإنجليزية', `63|${id}|الاسم الكامل بالإنجليزية`, p.en, 'الاسم الكامل بالإنجليزية']}
        />
        <Input
          v="disabled"
          className="relative w-full shrink-0"
          t={[
            'رقم الهوية / الإقامة',
            '63|رقم الهوية / الإقامة|1023456789',
            '1023456789',
            'رقم الهوية / الإقامة',
            'موثّق، وما يتغيّر من التطبيق.',
          ]}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start">
          <Input v="filled" className="relative flex-1 min-w-0" t={['رقم الجوال', `63|${id}|رقم الجوال`, p.phone, 'رقم الجوال']} />
          <div className="relative shrink-0 flex flex-col items-end pt-[28px]">
            <Swap
              id={'63d-shared-personaldata-abdullah/619:28328'}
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
          t={['البريد الإلكتروني', `63|${id}|البريد الإلكتروني`, p.email, 'البريد الإلكتروني']}
        />
        <Input
          v="filled"
          className="relative w-full shrink-0"
          t={['تاريخ الميلاد', '63|تاريخ الميلاد|3 مارس 1988', '3 مارس 1988', 'تاريخ الميلاد']}
        />
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Button v="primary-default-full" className="relative flex-1 min-w-0 min-h-[48px]" t={['حفظ']} a={[savePersonal(id)]} />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['إلغاء']}
            a={[[call(() => clearPersonal(id)), go('63-shared-profile-roleswitcher', 'back')]]}
          />
        </div>
      </div>
    </Screen>
  );
}
