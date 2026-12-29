/** 44b-Parent-AccountSwitcher-Sheet — Figma 168:3203 */
import { Art, Screen, Show, StatusBarSpace, Swap, TabBar, Tap, img } from '../ui';
import { back, go, open, ref, set, when, eq, neq, and } from '../lib/actions';
import { AssistantButton, AvatarCharacter, Button, SectionHeader } from '../design-system/components';

export default function Screen44bParentAccountswitcherSheet() {
  return (
    <Screen name="44b-parent-accountswitcher-sheet" size="wide" className="bg-surface-base">
      <div className="absolute inset-x-0 inset-y-0 flex flex-col items-start bg-surface-base overflow-hidden">
        <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
        <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <StatusBarSpace />
          <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
            <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">حسابي</p>
            <Art name="settings-44" className="relative text-text-primary" />
          </div>
        </div>
        <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[8px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <AvatarCharacter
              v="default"
              className="relative w-[96px] shrink-0 h-[96px]"
              t={[
                '44b-parent-accountswitcher-sheet/I677:20759;626:2462',
                '44b-parent-accountswitcher-sheet/I677:20759;675:3676',
                '44b-parent-accountswitcher-sheet/I677:20759;626:2466',
                '44b-parent-accountswitcher-sheet/I677:20759;626:2468',
              ]}
            />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">عبدالله العمري</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">abdullah@example.com</p>
              <div className="relative w-[8px] h-[8px] shrink-0 overflow-hidden" />
              <Button v="soft-default-compact-2" className="relative w-[160px] min-h-[44px] shrink-0" t={['خصّص شخصيتك']} />
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
            <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] justify-start items-center">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">التابعون</p>
              <div className="relative shrink-0 min-h-[44px] flex justify-start items-center">
                <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                  <Art name="user-plus-20" className="relative text-text-action" />
                  <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                    إضافة تابع
                  </p>
                </div>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
              <Show when="dependent/fahad-linked">
                <div className="relative flex-1 min-w-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-dependent-blue rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-dependent-blue-motif overflow-hidden">
                  <div className="relative w-[40px] h-[40px] shrink-0 bg-surface-motif rounded-full overflow-hidden">
                    <Swap
                      id={'44b-parent-accountswitcher-sheet/I677:20773;626:2462'}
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
                      id={'44b-parent-accountswitcher-sheet/I677:20773;675:3676'}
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
                      id={'44b-parent-accountswitcher-sheet/I677:20773;626:2466'}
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
                      id={'44b-parent-accountswitcher-sheet/I677:20773;626:2468'}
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
                  <div className="relative w-full shrink-0 flex flex-col items-end overflow-hidden">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">فهد</p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">برمجة الألعاب</p>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-end overflow-hidden">
                    <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-primary">أنجز 10%</p>
                    <div className="relative w-full h-[8px] shrink-0 bg-surface-sheet rounded-full overflow-hidden">
                      <div className="absolute right-[0px] w-[13.65px] top-[0px] bottom-[0px] bg-action-primary rounded-full" />
                    </div>
                  </div>
                </div>
              </Show>
              <Show when="dependent/noura-linked">
                <div className="relative flex-1 min-w-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-dependent-mint rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-dependent-mint-motif overflow-hidden">
                  <div className="relative w-[40px] h-[40px] shrink-0 bg-surface-motif rounded-full overflow-hidden">
                    <Swap
                      id={'44b-parent-accountswitcher-sheet/I677:20764;626:2451'}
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
                      id={'44b-parent-accountswitcher-sheet/I677:20764;626:2453'}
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
                      id={'44b-parent-accountswitcher-sheet/I677:20764;626:2455'}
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
                      id={'44b-parent-accountswitcher-sheet/I677:20764;626:2457'}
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
                  <div className="relative w-full shrink-0 flex flex-col items-end overflow-hidden">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نورة</p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الأمن السيبراني</p>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-end overflow-hidden">
                    <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-primary">أنجزت 80%</p>
                    <div className="relative w-full h-[8px] shrink-0 bg-surface-sheet rounded-full overflow-hidden">
                      <div className="absolute left-[27.3px] right-[0px] top-[0px] bottom-[0px] bg-action-primary rounded-full" />
                    </div>
                  </div>
                </div>
              </Show>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['ملفي الشخصي']} />
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <Art name="award-2" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الإنجازات</p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <Art name="megaphone" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">التحديثات</p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <Art name="calendar-24" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المواعيد</p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <Art name="heart-24" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المفضلة</p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <Art name="id-card-24" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">السيرة الذاتية</p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['الحساب']} />
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <Art name="users-24" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تبديل الحساب</p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
                <div className="relative w-[24px] shrink-0 h-[24px]">
                  <Art name="vector-8" className="absolute left-[4px] top-[3px] text-icon-default" />
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">البيانات الشخصية</p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
              <Art name="requests" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">طلبات الإجازة</p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </div>
          </div>
          <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
        </div>
        <AssistantButton v="default-2" className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]" />
        <TabBar
          active={3}
          items={[
            {
              label: 'الرئيسية',
              icon: 'house',
              on: [
                when([eq(ref('user/home'), 'guest'), [go('09-guest-home', 'fade')]], [true, []]),
                when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
                when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
                when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
                when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
                when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
                when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
                when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
              ],
            },
            { label: 'اكتشف', icon: 'compass', on: [go('10-visitor-activities-all', 'fade')] },
            {
              label: 'مبادراتي',
              icon: 'route',
              on: [
                set('nav/login-from', 'switcher'),
                when([eq(ref('user/home'), 'guest'), [open('sheet-09f-guest-loginrequired', 'sheet')]], [true, []]),
                when([eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'fade')]], [true, []]),
                when(
                  [and(neq(ref('user/home'), 'guest'), neq(ref('user/home'), 'trainee')), [go('63b-shared-journeys-default', 'fade')]],
                  [true, []],
                ),
              ],
            },
            { label: 'حسابي', icon: 'user', on: [] },
          ]}
        />
      </div>
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.6]" on={[back()]} label="تعتيم"></Tap>
      <div
        className="absolute inset-x-0 top-[calc(333px+var(--dt))] bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px]"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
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
                  id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37644;626:2462'}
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
                  id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37644;675:3676'}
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
                  id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37644;626:2466'}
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
                  id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37644;626:2468'}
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
                      id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37658;626:2462'}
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
                      id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37658;675:3676'}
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
                      id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37658;626:2466'}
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
                      id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37658;626:2468'}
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
                      open('sheet-44c-parent-unlinkdependent-confirm', 'sheet'),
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
                      id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37672;626:2451'}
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
                      id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37672;626:2453'}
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
                      id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37672;626:2455'}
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
                      id={'44b-parent-accountswitcher-sheet/I833:37625;833:2659;833:37672;626:2457'}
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
                      open('sheet-44c-parent-unlinkdependent-confirm', 'sheet'),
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
                on={[open('sheet-64c-shared-logout-confirm', 'sheet')]}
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
