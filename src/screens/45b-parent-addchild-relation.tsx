/** 45b-Parent-AddChild-Relation — Figma 271:6877 */
import { Art, Screen, Show, StatusBarSpace, Swap, Tap, Value } from '../ui';
import { change, go, open, ref, set, when, eq } from '../lib/actions';
import { Button, Input, Selector, TopBar } from '../design-system/components';

export default function Screen45bParentAddchildRelation() {
  return (
    <Screen name="45b-parent-addchild-relation" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['إضافة تابع']}
        a={[[go('45-parent-addchild-default', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[48px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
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
              id={'45b-parent-addchild-relation/616:28168'}
              set="relation-menu"
              init="الحالة=مفتوح"
              className="relative w-[171px] h-[48px] shrink-0"
            >
              <div className="relative w-[171px] h-[48px] shrink-0">
                <Tap
                  className="absolute left-[0px] w-[171px] top-[0px] h-[48px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
                  on={[change('relation-menu', 'الحالة=مغلق')]}
                >
                  <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">
                    <Value of="child/relation" />
                  </p>
                  <Art name="chevron-down" className="relative text-icon-default" />
                </Tap>
                <div
                  className="absolute left-[0px] w-[171px] top-[52px] flex flex-col items-end pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  style={{ boxShadow: '0px 8px 24px 0px var(--shadow-brand-14)' }}
                >
                  <Tap
                    className="relative w-full min-h-[44px] shrink-0 flex justify-start items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
                    on={[set('form/relation-other', false), set('child/relation', 'أب'), change('relation-menu', 'الحالة=مغلق')]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">أب</p>
                  </Tap>
                  <Tap
                    className="relative w-full min-h-[44px] shrink-0 flex justify-start items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
                    on={[set('form/relation-other', false), set('child/relation', 'أم'), change('relation-menu', 'الحالة=مغلق')]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">أم</p>
                  </Tap>
                  <Tap
                    className="relative w-full min-h-[44px] shrink-0 flex justify-start items-center pr-[12px] pl-[12px] rounded-[8px] overflow-hidden"
                    on={[set('form/relation-other', true), set('child/relation', 'أخرى'), change('relation-menu', 'الحالة=مغلق')]}
                  >
                    <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">أخرى</p>
                  </Tap>
                </div>
              </div>
            </Swap>
          </div>
        </div>
        <Show when="form/relation-other">
          <Input v="filled-4" className="relative w-full shrink-0" />
        </Show>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start">
          <Input v="filled" className="relative flex-1 min-w-0" t={['رقم الجوال', '45|رقم الجوال|551234567', '551234567', 'رقم الجوال']} />
          <div className="relative shrink-0 flex flex-col items-end pt-[28px]">
            <Swap
              id={'45b-parent-addchild-relation/616:28193'}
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
            <div className="relative w-full shrink-0 flex gap-[16px] justify-start items-center overflow-hidden">
              <div className="relative shrink-0 min-h-[44px] flex gap-[8px] justify-start items-center overflow-hidden">
                <Selector v="radio-on" className="relative w-[24px] shrink-0 h-[24px]" />
                <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">ذكر</p>
              </div>
              <div className="relative shrink-0 min-h-[44px] flex gap-[8px] justify-start items-center overflow-hidden">
                <Selector v="radio-off" className="relative w-[24px] shrink-0 h-[24px]" />
                <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-primary">أنثى</p>
              </div>
            </div>
          </div>
        </div>
        <Tap
          className="relative w-full min-h-[44px] shrink-0 flex gap-[12px] justify-start items-center overflow-hidden"
          on={[
            when(
              [eq(ref('form/health-issues'), 'On'), [set('form/health-issues', 'Off'), set('form/submit-state', 'Disabled')]],
              [true, [set('form/health-issues', 'On'), set('form/submit-state', 'Default')]],
            ),
          ]}
        >
          <Swap
            id={'45b-parent-addchild-relation/271:6910'}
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
          <Button
            v="primary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['حفظ']}
            a={[
              [
                set('toast/title', 'أُضيف التابع'),
                set('toast/body', 'حفظنا بيانات فهد، وتقدر تسجّله في برنامج الحين.'),
                set('dependent/fahad-linked', true),
                go('46a-parent-childprofile-new', 'forward'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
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
