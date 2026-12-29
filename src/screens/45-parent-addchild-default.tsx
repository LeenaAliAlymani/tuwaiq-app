/** 45-Parent-AddChild-Default — Figma 168:3337 */
import { cx } from '../lib/cx';
import { saveChild } from '../app/personal';
import { RadioPick, useField } from '../ui/Form';
import { useEffect } from 'react';
import { read, setVar, useVar } from '../lib/store';
import { dependentStyle } from '../app/theme';
import { PersonAvatar } from '../ui/PersonAvatar';
import { Art, Screen, Show, StatusBarSpace, Swap, Tap, Value } from '../ui';
import { change, go, ref, set, when, eq } from '../lib/actions';
import { Button, Input, TopBar } from '../design-system/components';

const colors = [
  ['أزرق', 'bg-dependent-blue'],
  ['وردي', 'bg-dependent-pink'],
  ['نعناعي', 'bg-dependent-mint'],
  ['كريمي', 'bg-dependent-cream'],
  ['بنفسجي', 'bg-dependent-lavender'],
];

export default function Screen45ParentAddchildDefault() {
  const theme = useVar('dependent/theme');
  const childName = useField('45|الاسم بالعربية|فهد', 'فهد').trim().split(' ')[0] || 'التابع';
  useEffect(() => setVar('dependent/theme', read('dependent/theme-saved')), []);
  return (
    <Screen name="45-parent-addchild-default" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['إضافة تابع']}
        a={[
          [
            when([eq(ref('nav/addchild-from'), 'switcher'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
            when([eq(ref('nav/addchild-from'), 'single'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/addchild-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
            when([eq(ref('nav/addchild-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
          نربط حساب التابع بحسابك لتتابع تقدمه ومهامه.
        </p>
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">لون بطاقات التابع</p>
          <div role="radiogroup" aria-label="لون بطاقات التابع" className="w-full flex gap-[clamp(6px,3.3vw,13px)]">
            {colors.map(([name, fill], i) => {
              const on = String(theme) === String(i + 1);
              return (
                <button
                  key={name}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={name}
                  onClick={() => setVar('dependent/theme', String(i + 1))}
                  className={cx(
                    'tap w-[48px] h-[48px] grid place-items-center rounded-full',
                    on && 'outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary',
                  )}
                >
                  <span
                    className={cx(
                      'w-[36px] h-[36px] rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
                      fill,
                    )}
                  />
                </button>
              );
            })}
          </div>
          <div
            style={dependentStyle(theme)}
            className="relative w-full h-[88px] shrink-0 bg-p-dependent-theme-color rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          >
            <div className="absolute left-[0px] w-[26px] top-[0px] h-[26px] bg-p-dependent-theme-motif" />
            <div className="absolute left-[26px] w-[26px] top-[26px] h-[40px] bg-p-dependent-theme-motif" />
            <div className="absolute left-[52px] w-[26px] top-[66px] h-[26px] bg-p-dependent-theme-motif" />
            <div className="absolute right-[123px] w-[40px] top-[0px] h-[20px] bg-p-dependent-theme-motif" />
            <div className="absolute right-[97px] w-[26px] top-[20px] h-[26px] bg-p-dependent-theme-motif" />
            <div className="absolute right-[16px] w-[56px] top-[16px] h-[56px] bg-surface-motif rounded-full overflow-hidden">
              <PersonAvatar who="fahad" scale={0.441} x={-7.28} y={-9.45} mouth={2.2} />
            </div>
            <div className="absolute right-[84px] w-[170px] top-[20px] h-[48px] flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{`بطاقات ${childName}`}</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                كذا بيطلع لونها في صفحته
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center overflow-hidden">
          <Input v="filled" className="relative flex-1 min-w-0" t={['الاسم بالعربية', '45|الاسم بالعربية|فهد', 'فهد', 'الاسم بالعربية']} />
          <Input
            v="filled"
            className="relative flex-1 min-w-0"
            t={['اسم الأب بالعربية', '45|اسم الأب بالعربية|عبدالله', 'عبدالله', 'اسم الأب بالعربية']}
          />
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center overflow-hidden">
          <Input
            v="filled"
            className="relative flex-1 min-w-0"
            t={['اسم العائلة بالعربية', '45|اسم العائلة بالعربية|العمري', 'العمري', 'اسم العائلة بالعربية']}
          />
          <Input
            v="filled"
            className="relative flex-1 min-w-0"
            t={['الاسم بالإنجليزية', '45|الاسم بالإنجليزية|Fahad', 'Fahad', 'الاسم بالإنجليزية']}
          />
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center overflow-hidden">
          <Input
            v="filled"
            className="relative flex-1 min-w-0"
            t={['اسم الأب بالإنجليزية', '45|اسم الأب بالإنجليزية|Abdullah', 'Abdullah', 'اسم الأب بالإنجليزية']}
          />
          <Input
            v="filled"
            className="relative flex-1 min-w-0"
            t={['اسم العائلة بالإنجليزية', '45|اسم العائلة بالإنجليزية|Alomari', 'Alomari', 'اسم العائلة بالإنجليزية']}
          />
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center overflow-hidden">
          <Input
            v="filled"
            className="relative flex-1 min-w-0"
            t={['رقم الهوية / الإقامة', '45|رقم الهوية / الإقامة|1122334455', '1122334455', 'رقم الهوية / الإقامة']}
          />
          <Input v="filled-2" className="relative flex-1 min-w-0" t={['الجنسية', '45|الجنسية|سعودي', 'سعودي', 'الجنسية']} />
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Input
            v="filled-3"
            className="relative flex-1 min-w-0"
            t={['تاريخ الميلاد', '45|تاريخ الميلاد|12 مارس 2012', '12 مارس 2012', 'تاريخ الميلاد']}
          />
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-end">
            <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">صلة القرابة</p>
            <Swap
              id={'45-parent-addchild-default/616:28151'}
              set="relation-menu"
              init="الحالة=مغلق"
              className="relative w-full h-[48px] shrink-0"
              on={[change('relation-menu', 'الحالة=مفتوح')]}
            >
              <Tap className="relative w-full h-[48px] shrink-0" on={[change('relation-menu', 'الحالة=مفتوح')]}>
                <div className="absolute left-[0px] w-full top-[0px] h-[48px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
                    <Value of="child/relation" />
                  </p>
                  <Art name="chevron-down" className="relative text-icon-default" />
                </div>
              </Tap>
            </Swap>
          </div>
        </div>
        <Show when="form/relation-other">
          <Input v="filled" className="relative w-full shrink-0" t={['صلة القرابة الأخرى', '45|صلة أخرى', '', 'صلة القرابة الأخرى']} />
        </Show>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start">
          <Input v="filled" className="relative flex-1 min-w-0" t={['رقم الجوال', '45|رقم الجوال|551234567', '551234567', 'رقم الجوال']} />
          <div className="relative shrink-0 flex flex-col items-end pt-[28px]">
            <Swap
              id={'45-parent-addchild-default/616:28159'}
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
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start overflow-hidden">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start overflow-hidden">
            <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الجنس</p>
            <RadioPick id="45|الجنس" options={['ذكر', 'أنثى']} initial="ذكر" />
          </div>
        </div>
        <Tap
          className="relative w-full min-h-[44px] shrink-0 flex gap-[12px] justify-start items-center overflow-hidden"
          on={[when([eq(ref('form/health-issues'), 'On'), [set('form/health-issues', 'Off')]], [true, [set('form/health-issues', 'On')]])]}
        >
          <Swap
            id={'45-parent-addchild-default/271:6865'}
            set="selector"
            init="Kind=Checkbox, State=Off"
            bind={{ State: 'form/health-issues' }}
            className="relative w-[24px] shrink-0 h-[24px]"
          >
            <div className="relative w-[24px] shrink-0 h-[24px] bg-surface-base rounded-[8px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden" />
          </Swap>
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
            هل يعاني من مشاكل صحية؟
          </p>
        </Tap>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center overflow-hidden">
          <Button v="primary-default-full" className="relative flex-1 min-w-0 min-h-[48px]" t={['حفظ']} a={[saveChild]} />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['إلغاء']}
            a={[
              [
                when([eq(ref('nav/addchild-from'), 'switcher'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
                when([eq(ref('nav/addchild-from'), 'single'), [go('23-trainee-home-default', 'back')]], [true, []]),
                when([eq(ref('nav/addchild-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
                when([eq(ref('nav/addchild-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
              ],
            ]}
          />
        </div>
      </div>
    </Screen>
  );
}
