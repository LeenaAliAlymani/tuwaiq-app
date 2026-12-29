/** 63e-Parent-Profile-DataSaved — Figma 619:28363 */
import { Art, After, Screen, Show, StatusBarSpace, Swap, TabBar, Tap, img } from '../ui';
import { go, open, ref, set, when, eq, neq, and } from '../lib/actions';
import { AssistantButton, AvatarCharacter, Button, ConfirmationToast, ListRow, SectionHeader } from '../design-system/components';

export default function Screen63eParentProfileDatasaved() {
  return (
    <Screen name="63e-parent-profile-datasaved" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <After seconds={2.2} on={[go('63-shared-profile-roleswitcher', 'fade')]} />
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">حسابي</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[set('nav/settings-from', 'profile'), go('64-shared-settings-default', 'forward')]}
            label="الإعدادات"
          >
            <Art name="settings-2" className="relative text-text-primary" />
          </Tap>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[8px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <AvatarCharacter
            v="default-2"
            className="relative w-[96px] shrink-0 h-[96px]"
            t={[
              '63e-parent-profile-datasaved/I619:28379;626:2462',
              '63e-parent-profile-datasaved/I619:28379;675:3676',
              '63e-parent-profile-datasaved/I619:28379;626:2466',
              '63e-parent-profile-datasaved/I619:28379;626:2468',
            ]}
            a={[[go('63c-avatar-0-start', 'fade')]]}
          />
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">عبدالله العمري</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">abdullah@example.com</p>
            <div className="relative w-[8px] h-[8px] shrink-0 overflow-hidden" />
            <Button
              v="soft-default-compact"
              className="relative w-[160px] min-h-[44px] shrink-0"
              t={['خصّص شخصيتك']}
              a={[[go('63c-avatar-0-start', 'fade')]]}
            />
          </div>
          <Art name="pencil-2" className="absolute right-[66px] top-[68px]" />
          <Tap
            className="absolute right-[60px] w-[44px] top-[62px] h-[44px] overflow-hidden"
            on={[go('63c-avatar-0-start', 'fade')]}
            label="تعديل الشخصية"
          ></Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
          <SectionHeader
            v="on-3"
            className="relative w-full min-h-[44px] shrink-0"
            t={['التابعون', 'إضافة تابع']}
            a={[[set('nav/addchild-from', 'profile'), go('45-parent-addchild-default', 'forward')]]}
          />
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Show when="dependent/fahad-linked">
              <Tap
                className="relative flex-1 min-w-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-dependent-blue rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-dependent-blue-motif overflow-hidden"
                on={[set('nav/child-from', 'profile'), go('46-parent-childprofile-progress', 'forward')]}
              >
                <div className="relative w-[40px] h-[40px] shrink-0 bg-surface-motif rounded-full overflow-hidden">
                  <Swap
                    id={'63e-parent-profile-datasaved/I673:19743;626:2462'}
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
                    id={'63e-parent-profile-datasaved/I673:19743;675:3676'}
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
                    id={'63e-parent-profile-datasaved/I673:19743;626:2466'}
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
                    id={'63e-parent-profile-datasaved/I673:19743;626:2468'}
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
              </Tap>
            </Show>
            <Show when="dependent/noura-linked">
              <Tap
                className="relative flex-1 min-w-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-dependent-mint rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-dependent-mint-motif overflow-hidden"
                on={[set('nav/child-from', 'profile'), go('46b-parent-childprofile-noura', 'forward')]}
              >
                <div className="relative w-[40px] h-[40px] shrink-0 bg-surface-motif rounded-full overflow-hidden">
                  <Swap
                    id={'63e-parent-profile-datasaved/I673:19674;626:2451'}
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
                    id={'63e-parent-profile-datasaved/I673:19674;626:2453'}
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
                    id={'63e-parent-profile-datasaved/I673:19674;626:2455'}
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
                    id={'63e-parent-profile-datasaved/I673:19674;626:2457'}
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
              </Tap>
            </Show>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['ملفي الشخصي']} />
          <ListRow
            v="chevron-13"
            className="relative w-full shrink-0"
            t={['الإنجازات']}
            a={[
              [
                set('profile/name-ar', 'عبدالله العمري'),
                set('profile/name-en', 'Abdullah Alamri'),
                go('63h-profile-achievements', 'forward'),
              ],
            ]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow v="chevron-14" className="relative w-full shrink-0" t={['التحديثات']} a={[[go('63i-profile-updates', 'forward')]]} />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow v="chevron-15" className="relative w-full shrink-0" t={['المواعيد']} a={[[go('63j-profile-appointments', 'forward')]]} />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-16"
            className="relative w-full shrink-0"
            t={['المفضلة']}
            a={[[set('nav/favorites-from', 'profile'), go('14-visitor-favorites-default', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-17"
            className="relative w-full shrink-0"
            t={['السيرة الذاتية']}
            a={[[go('63k2-profile-cv-abdullah', 'forward')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['الحساب']} />
          <ListRow
            v="chevron-18"
            className="relative w-full shrink-0"
            t={['تبديل الحساب']}
            a={[[set('nav/switcher-from', 'profile'), open('sheet-44b-parent-accountswitcher-sheet', 'sheet')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-19"
            className="relative w-full shrink-0"
            t={['البيانات الشخصية']}
            a={[[go('63d-shared-personaldata-abdullah', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-20"
            className="relative w-full shrink-0"
            t={['طلبات الإجازة']}
            a={[[set('nav/leave-from', 'profile'), go('57-trainer-leaverequest-tracking', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'profile'), go('70-trainee-assistant-start', 'forward')]]}
      />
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
              when([eq(ref('user/home'), 'guest'), [go('09d-guest-journeys', 'fade')]], [true, []]),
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
      <ConfirmationToast
        v="default"
        className="absolute left-[20px] right-[20px] top-[calc(62px+var(--dt))] min-h-[60px]"
        t={['حُفظت بياناتك', 'التعديلات ظهرت في حسابك.']}
      />
    </Screen>
  );
}
