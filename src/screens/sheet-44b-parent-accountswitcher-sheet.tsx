/** Overlay / 44b-Parent-AccountSwitcher-Sheet — Figma 852:36328 */
import { Art, Screen, Show, Swap, Tap, img } from '../ui';
import { close, go, set, swap } from '../lib/actions';

export default function ScreenSheet44bParentAccountswitcherSheet() {
  return (
    <Screen name="sheet-44b-parent-accountswitcher-sheet" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
          <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">تبديل الحساب</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start">
            <div
              className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-action-primary rounded-[16px]"
              data-camp="tuwaiq"
            >
              <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
                <Swap
                  id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36343;626:2462'}
                  scale={[160, 160, 0.315, 0.315]}
                  set="avatar-hair-male"
                  init="الخيار=2"
                  bind={{ الخيار: 'avatar2/hair-m' }}
                  className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
                >
                  <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                    <div
                      className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]"
                      style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
                    />
                  </div>
                </Swap>
                <Swap
                  id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36343;675:3676'}
                  scale={[160, 160, 0.315, 0.315]}
                  set="avatar-eyes-plain"
                  init="الخيار=5"
                  bind={{ الخيار: 'avatar2/eyes' }}
                  className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
                >
                  <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                    <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                      <div className="absolute left-[27.5px] w-[3.31px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                      <div className="absolute left-[20.11px] w-[2.98px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                      <div
                        className="absolute left-[16.38px] w-[17.64px] top-[26.41px] h-[7.2px]"
                        style={{
                          background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`,
                          mixBlendMode: 'multiply',
                        }}
                      />
                    </div>
                  </div>
                </Swap>
                <Swap
                  id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36343;626:2466'}
                  scale={[160, 160, 0.315, 0.315]}
                  set="avatar-mouth"
                  init="الخيار=1"
                  bind={{ الخيار: 'avatar2/mouth' }}
                  className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]"
                >
                  <div className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]">
                    <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                      <div
                        className="absolute left-[19.85px] w-[10.71px] top-[32.04px] h-[3.97px]"
                        style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                      />
                    </div>
                  </div>
                </Swap>
                <Swap
                  id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36343;626:2468'}
                  scale={[160, 160, 0.315, 0.315]}
                  set="avatar-accessory"
                  init="الخيار=0"
                  bind={{ الخيار: 'avatar2/accessory' }}
                  className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
                >
                  <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                    <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]" />
                  </div>
                </Swap>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-on-action">عبدالله</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-on-brand-muted">
                  abdullah@example.com
                </p>
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[4px] overflow-hidden">
                  <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[10px] pl-[10px] bg-type-camp rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-theme-blue-text">
                      الحساب الأساسي
                    </p>
                  </div>
                </div>
              </div>
              <Art name="check-28" className="relative" />
            </div>
            <div className="relative w-full shrink-0 flex flex-col items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-base rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <Show when="dependent/fahad-linked">
                <Tap
                  className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px]"
                  data-camp="tuwaiq"
                  on={[set('nav/child-from', 'switcher'), go('46-parent-childprofile-progress', 'fade')]}
                >
                  <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
                    <Swap
                      id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36357;626:2462'}
                      scale={[160, 160, 0.315, 0.315]}
                      set="avatar-hair-male"
                      init="الخيار=2"
                      bind={{ الخيار: 'avatar2/hair-m' }}
                      className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
                    >
                      <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                        <div
                          className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]"
                          style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
                        />
                      </div>
                    </Swap>
                    <Swap
                      id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36357;675:3676'}
                      scale={[160, 160, 0.315, 0.315]}
                      set="avatar-eyes-plain"
                      init="الخيار=5"
                      bind={{ الخيار: 'avatar2/eyes' }}
                      className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
                    >
                      <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                        <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                          <div className="absolute left-[27.5px] w-[3.31px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                          <div className="absolute left-[20.11px] w-[2.98px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                          <div
                            className="absolute left-[16.38px] w-[17.64px] top-[26.41px] h-[7.2px]"
                            style={{
                              background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`,
                              mixBlendMode: 'multiply',
                            }}
                          />
                        </div>
                      </div>
                    </Swap>
                    <Swap
                      id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36357;626:2466'}
                      scale={[160, 160, 0.315, 0.315]}
                      set="avatar-mouth"
                      init="الخيار=1"
                      bind={{ الخيار: 'avatar2/mouth' }}
                      className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]"
                    >
                      <div className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]">
                        <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                          <div
                            className="absolute left-[19.85px] w-[10.71px] top-[32.04px] h-[3.97px]"
                            style={{
                              background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`,
                              mixBlendMode: 'multiply',
                            }}
                          />
                        </div>
                      </div>
                    </Swap>
                    <Swap
                      id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36357;626:2468'}
                      scale={[160, 160, 0.315, 0.315]}
                      set="avatar-accessory"
                      init="الخيار=0"
                      bind={{ الخيار: 'avatar2/accessory' }}
                      className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
                    >
                      <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                        <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]" />
                      </div>
                    </Swap>
                  </div>
                  <div className="relative flex-1 min-w-0 flex flex-col items-start">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">فهد</p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                      abdullah@example.com
                    </p>
                    <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[4px] overflow-hidden">
                      <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[10px] pl-[10px] bg-type-camp rounded-full overflow-hidden">
                        <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-theme-blue-text">
                          حساب تابع
                        </p>
                      </div>
                      <p className="w-[43px] shrink-0 self-stretch text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                        14 عامًا
                      </p>
                    </div>
                  </div>
                  <Tap
                    className="relative shrink-0 flex flex-col gap-[4px] items-center overflow-hidden"
                    on={[
                      set('dependent/unlink-target', 'fahad'),
                      set('dependent/unlink-title', 'هل تريد فصل حساب فهد؟'),
                      set(
                        'dependent/unlink-body',
                        'لن يظهر فهد في حسابك، ولن تصلك مهامه وتقدّمه. بياناته تبقى محفوظة، ويمكنك إضافته من جديد.',
                      ),
                      swap('sheet-44c-parent-unlinkdependent-confirm', 'sheet'),
                    ]}
                  >
                    <Art name="unlink" className="relative" />
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
                      فصل الحساب
                    </p>
                  </Tap>
                </Tap>
              </Show>
              <Show when="dependent/fahad-linked">
                <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              </Show>
              <Show when="dependent/noura-linked">
                <Tap
                  className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px]"
                  data-camp="tuwaiq"
                  on={[set('nav/child-from', 'switcher'), go('46b-parent-childprofile-noura', 'forward')]}
                >
                  <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
                    <Swap
                      id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36371;626:2451'}
                      scale={[160, 160, 0.25, 0.25]}
                      set="avatar-hair-female"
                      init="الخيار=1"
                      bind={{ الخيار: 'avatar2/hair-f' }}
                      className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]"
                    >
                      <div className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]">
                        <div
                          className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]"
                          style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
                        />
                      </div>
                    </Swap>
                    <Swap
                      id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36371;626:2453'}
                      scale={[160, 160, 0.25, 0.25]}
                      set="avatar-eyes"
                      init="الخيار=5"
                      bind={{ الخيار: 'avatar2/eyes' }}
                      className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]"
                    >
                      <div className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]">
                        <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]">
                          <div className="absolute left-[21.83px] w-[2.63px] top-[23.94px] h-[1.46px] bg-[#ffffff] rounded-full" />
                          <div className="absolute left-[15.96px] w-[2.37px] top-[23.94px] h-[1.46px] bg-[#ffffff] rounded-full" />
                          <div
                            className="absolute left-[13px] w-[14px] top-[20.46px] h-[5.71px]"
                            style={{
                              background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`,
                              mixBlendMode: 'multiply',
                            }}
                          />
                        </div>
                      </div>
                    </Swap>
                    <Swap
                      id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36371;626:2455'}
                      scale={[160, 160, 0.25, 0.25]}
                      set="avatar-mouth"
                      init="الخيار=1"
                      bind={{ الخيار: 'avatar2/mouth' }}
                      className="absolute left-[0px] w-[40px] top-[-0.5px] h-[40px]"
                    >
                      <div className="absolute left-[0px] w-[40px] top-[-0.5px] h-[40px]">
                        <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]">
                          <div
                            className="absolute left-[15.75px] w-[8.5px] top-[25.42px] h-[3.15px]"
                            style={{
                              background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`,
                              mixBlendMode: 'multiply',
                            }}
                          />
                        </div>
                      </div>
                    </Swap>
                    <Swap
                      id={'sheet-44b-parent-accountswitcher-sheet/I852:36331;833:2659;852:36371;626:2457'}
                      scale={[160, 160, 0.25, 0.25]}
                      set="avatar-accessory"
                      init="الخيار=0"
                      bind={{ الخيار: 'avatar2/accessory' }}
                      className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]"
                    >
                      <div className="absolute left-[0px] w-[40px] top-[-1.75px] h-[40px]">
                        <div className="absolute left-[0px] w-[40px] top-[0px] bottom-[0px]" />
                      </div>
                    </Swap>
                  </div>
                  <div className="relative flex-1 min-w-0 flex flex-col items-start">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نورة</p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                      abdullah@example.com
                    </p>
                    <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[4px] overflow-hidden">
                      <div className="relative shrink-0 flex justify-start items-center pt-[4px] pb-[4px] pr-[10px] pl-[10px] bg-type-camp rounded-full overflow-hidden">
                        <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-theme-blue-text">
                          حساب تابع
                        </p>
                      </div>
                      <p className="w-[43px] shrink-0 self-stretch text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                        16 عامًا
                      </p>
                    </div>
                  </div>
                  <Tap
                    className="relative shrink-0 flex flex-col gap-[4px] items-center overflow-hidden"
                    on={[
                      set('dependent/unlink-target', 'noura'),
                      set('dependent/unlink-title', 'هل تريد فصل حساب نورة؟'),
                      set(
                        'dependent/unlink-body',
                        'لن تظهر نورة في حسابك، ولن تصلك مهامها وتقدّمها. بياناتها تبقى محفوظة، ويمكنك إضافتها من جديد.',
                      ),
                      swap('sheet-44c-parent-unlinkdependent-confirm', 'sheet'),
                    ]}
                  >
                    <Art name="unlink" className="relative" />
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
                      فصل الحساب
                    </p>
                  </Tap>
                </Tap>
              </Show>
              <Show when="dependent/noura-linked">
                <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              </Show>
              <Tap
                className="relative w-full min-h-[52px] shrink-0 flex gap-[12px] justify-start items-center overflow-hidden"
                on={[set('nav/addchild-from', 'switcher'), go('45-parent-addchild-default', 'forward')]}
              >
                <Art name="user-plus-24" className="relative text-text-primary" />
                <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                  إضافة تابع جديد
                </p>
              </Tap>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <Tap
                className="relative w-full min-h-[52px] shrink-0 flex gap-[12px] justify-start items-center overflow-hidden"
                on={[swap('sheet-64c-shared-logout-confirm', 'sheet')]}
              >
                <Art name="log-out" className="relative text-text-error" />
                <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">
                  تسجيل الخروج
                </p>
              </Tap>
            </div>
          </div>
        </div>
      </div>
    </Screen>
  );
}
