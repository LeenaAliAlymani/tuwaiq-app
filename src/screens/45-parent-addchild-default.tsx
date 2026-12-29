/** 45-Parent-AddChild-Default — Figma 168:3337 */
import { Art, Screen, Show, StatusBarSpace, Swap, Tap, Value, img } from '../ui';
import { change, go, open, ref, set, when, eq } from '../lib/actions';
import { Button, Input, Selector, TopBar } from '../design-system/components';

export default function Screen45ParentAddchildDefault() {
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
          <div className="relative w-full wide-row h-[48px] shrink-0">
            <Swap
              id={'45-parent-addchild-default/524:27773'}
              set="picker-colors"
              init="Value=1"
              bind={{ Value: 'dependent/theme' }}
              className="absolute right-[0px] w-[353px] top-[0px] h-[104px]"
            >
              <div className="absolute right-[0px] w-[353px] top-[0px] h-[104px]">
                <div className="absolute right-[0px] w-[48px] top-[0px] h-[48px] rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-action-primary" />
              </div>
            </Swap>
            <Tap
              className="absolute right-[0px] w-[48px] top-[0px] bottom-[0px] overflow-hidden"
              on={[
                set('dependent/theme', '1'),
                set('dependent/theme-color', ref('color/dependent/blue')),
                set('dependent/theme-motif', ref('color/dependent/blue-motif')),
              ]}
              label="أزرق"
            >
              <div className="absolute right-[6px] w-[36px] top-[6px] h-[36px] bg-dependent-blue rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong" />
            </Tap>
            <Tap
              className="absolute right-[61px] w-[48px] top-[0px] bottom-[0px] overflow-hidden"
              on={[
                set('dependent/theme', '2'),
                set('dependent/theme-color', ref('color/dependent/pink')),
                set('dependent/theme-motif', ref('color/dependent/pink-motif')),
              ]}
              label="وردي"
            >
              <div className="absolute right-[6px] w-[36px] top-[6px] h-[36px] bg-dependent-pink rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong" />
            </Tap>
            <Tap
              className="absolute right-[122px] w-[48px] top-[0px] bottom-[0px] overflow-hidden"
              on={[
                set('dependent/theme', '3'),
                set('dependent/theme-color', ref('color/dependent/mint')),
                set('dependent/theme-motif', ref('color/dependent/mint-motif')),
              ]}
              label="نعناعي"
            >
              <div className="absolute right-[6px] w-[36px] top-[6px] h-[36px] bg-dependent-mint rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong" />
            </Tap>
            <Tap
              className="absolute right-[183px] w-[48px] top-[0px] bottom-[0px] overflow-hidden"
              on={[
                set('dependent/theme', '4'),
                set('dependent/theme-color', ref('color/dependent/cream')),
                set('dependent/theme-motif', ref('color/dependent/cream-motif')),
              ]}
              label="كريمي"
            >
              <div className="absolute right-[6px] w-[36px] top-[6px] h-[36px] bg-dependent-cream rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong" />
            </Tap>
            <Tap
              className="absolute right-[244px] w-[48px] top-[0px] bottom-[0px] overflow-hidden"
              on={[
                set('dependent/theme', '5'),
                set('dependent/theme-color', ref('color/dependent/lavender')),
                set('dependent/theme-motif', ref('color/dependent/lavender-motif')),
              ]}
              label="بنفسجي"
            >
              <div className="absolute right-[6px] w-[36px] top-[6px] h-[36px] bg-dependent-lavender rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong" />
            </Tap>
          </div>
          <div className="relative w-full h-[88px] shrink-0 bg-p-dependent-theme-color rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="absolute left-[0px] w-[26px] top-[0px] h-[26px] bg-p-dependent-theme-motif" />
            <div className="absolute left-[26px] w-[26px] top-[26px] h-[40px] bg-p-dependent-theme-motif" />
            <div className="absolute left-[52px] w-[26px] top-[66px] h-[26px] bg-p-dependent-theme-motif" />
            <div className="absolute right-[123px] w-[40px] top-[0px] h-[20px] bg-p-dependent-theme-motif" />
            <div className="absolute right-[97px] w-[26px] top-[20px] h-[26px] bg-p-dependent-theme-motif" />
            <div className="absolute right-[16px] w-[56px] top-[16px] h-[56px] bg-surface-motif rounded-full overflow-hidden">
              <Swap
                id={'45-parent-addchild-default/I524:27796;626:2462'}
                scale={[160, 160, 0.441, 0.441]}
                set="avatar-hair-male"
                init="الخيار=2"
                bind={{ الخيار: 'avatar2/hair-m' }}
                className="absolute left-[-7.28px] w-[70.56px] top-[-9.45px] h-[70.56px]"
              >
                <div className="absolute left-[-7.28px] w-[70.56px] top-[-9.45px] h-[70.56px]">
                  <div
                    className="absolute left-[0px] w-[70.56px] top-[0px] bottom-[0px]"
                    style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
                  />
                </div>
              </Swap>
              <Swap
                id={'45-parent-addchild-default/I524:27796;675:3676'}
                scale={[160, 160, 0.441, 0.441]}
                set="avatar-eyes-plain"
                init="الخيار=5"
                bind={{ الخيار: 'avatar2/eyes' }}
                className="absolute left-[-7.28px] w-[70.56px] top-[-9.45px] h-[70.56px]"
              >
                <div className="absolute left-[-7.28px] w-[70.56px] top-[-9.45px] h-[70.56px]">
                  <div className="absolute left-[0px] w-[70.56px] top-[0px] bottom-[0px]">
                    <div className="absolute left-[38.51px] w-[4.64px] top-[43.12px] h-[2.57px] bg-[#ffffff] rounded-full" />
                    <div className="absolute left-[28.15px] w-[4.17px] top-[43.12px] h-[2.57px] bg-[#ffffff] rounded-full" />
                    <div
                      className="absolute left-[22.93px] w-[24.7px] top-[36.97px] h-[10.08px]"
                      style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                    />
                  </div>
                </div>
              </Swap>
              <Swap
                id={'45-parent-addchild-default/I524:27796;626:2466'}
                scale={[160, 160, 0.441, 0.441]}
                set="avatar-mouth"
                init="الخيار=1"
                bind={{ الخيار: 'avatar2/mouth' }}
                className="absolute left-[-7.28px] w-[70.56px] top-[-7.25px] h-[70.56px]"
              >
                <div className="absolute left-[-7.28px] w-[70.56px] top-[-7.25px] h-[70.56px]">
                  <div className="absolute left-[0px] w-[70.56px] top-[0px] bottom-[0px]">
                    <div
                      className="absolute left-[27.78px] w-[14.99px] top-[44.85px] h-[5.56px]"
                      style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                    />
                  </div>
                </div>
              </Swap>
              <Swap
                id={'45-parent-addchild-default/I524:27796;626:2468'}
                scale={[160, 160, 0.441, 0.441]}
                set="avatar-accessory"
                init="الخيار=0"
                bind={{ الخيار: 'avatar2/accessory' }}
                className="absolute left-[-7.28px] w-[70.56px] top-[-9.45px] h-[70.56px]"
              >
                <div className="absolute left-[-7.28px] w-[70.56px] top-[-9.45px] h-[70.56px]">
                  <div className="absolute left-[0px] w-[70.56px] top-[0px] bottom-[0px]" />
                </div>
              </Swap>
            </div>
            <div className="absolute right-[84px] w-[170px] top-[20px] h-[48px] flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">بطاقات فهد</p>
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
              className="relative w-[171px] h-[48px] shrink-0"
              on={[change('relation-menu', 'الحالة=مفتوح')]}
            >
              <Tap className="relative w-[171px] h-[48px] shrink-0" on={[change('relation-menu', 'الحالة=مفتوح')]}>
                <div className="absolute left-[0px] w-[171px] top-[0px] h-[48px] flex justify-between items-center pr-[12px] pl-[12px] bg-surface-card rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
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
          <Input v="filled-4" className="relative w-full shrink-0" />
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
