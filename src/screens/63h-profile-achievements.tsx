/** 63h-Profile-Achievements — Figma 650:30652 */
import { useVar } from '../lib/store';
import { Art, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, open, set, when, ref, eq } from '../lib/actions';
import { AchievementBadge, Button, SectionHeader, TopBar } from '../design-system/components';
import { AchievementTabs } from '../ui/AchievementTabs';

export default function Screen63hProfileAchievements() {
  const trainee = useVar('user/home') === 'trainee';
  return (
    <Screen name="63h-profile-achievements" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['الإنجازات']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'back')]],
              [true, [go('63-shared-profile-roleswitcher', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <AchievementTabs active="all" />
        {trainee && (
          <Tap
            on={[go('23e-trainee-featuredofweek', 'forward')]}
            className="relative w-full shrink-0 flex flex-col gap-[14px] items-start pt-[18px] pb-[18px] pr-[18px] pl-[18px] bg-surface-brand-soft rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary overflow-hidden"
          >
            <div className="absolute left-[8px] w-[22px] top-[8px] h-[22px] bg-surface-card" />
            <div className="absolute left-[30px] w-[14px] top-[30px] h-[14px] bg-surface-card" />
            <div className="absolute left-[8px] w-[14px] top-[52px] h-[14px] bg-surface-card" />
            <div className="relative w-full shrink-0 flex justify-between items-center">
              <div className="relative shrink-0 -mr-[16px] flex gap-[12px] justify-end items-center">
                <div className="relative w-[68px] shrink-0 h-[68px]">
                  <div
                    className="absolute origin-top-left w-[60px] h-[60px] left-[2px] top-[6px] bg-type-camp rounded-[16px] overflow-hidden"
                    style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
                  >
                    <div className="absolute left-[0px] w-[60px] top-[0px] bottom-[0px] overflow-hidden">
                      <Swap
                        id={'63h-profile-achievements/I1017:33523;626:2451'}
                        scale={[160, 160, 0.375, 0.375]}
                        set="avatar-hair-female"
                        init="الخيار=1"
                        bind={{ الخيار: 'avatar2/hair-f' }}
                        className="absolute left-[0px] w-[60px] top-[-2.62px] h-[60px]"
                      >
                        <div className="absolute left-[0px] w-[60px] top-[-2.62px] h-[60px]">
                          <div
                            className="absolute left-[0px] w-[60px] top-[0px] bottom-[0px]"
                            style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
                          />
                        </div>
                      </Swap>
                      <Swap
                        id={'63h-profile-achievements/I1017:33523;626:2453'}
                        scale={[160, 160, 0.375, 0.375]}
                        set="avatar-eyes"
                        init="الخيار=5"
                        bind={{ الخيار: 'avatar2/eyes' }}
                        className="absolute left-[0px] w-[60px] top-[-2.62px] h-[60px]"
                      >
                        <div className="absolute left-[0px] w-[60px] top-[-2.62px] h-[60px]">
                          <div className="absolute left-[0px] w-[60px] top-[0px] bottom-[0px]">
                            <div className="absolute left-[32.74px] w-[3.94px] top-[35.91px] h-[2.19px] bg-[#ffffff] rounded-full" />
                            <div className="absolute left-[23.94px] w-[3.55px] top-[35.91px] h-[2.19px] bg-[#ffffff] rounded-full" />
                            <div
                              className="absolute left-[19.5px] w-[21px] top-[30.69px] h-[8.57px]"
                              style={{
                                background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`,
                                mixBlendMode: 'multiply',
                              }}
                            />
                          </div>
                        </div>
                      </Swap>
                      <Swap
                        id={'63h-profile-achievements/I1017:33523;626:2455'}
                        scale={[160, 160, 0.375, 0.375]}
                        set="avatar-mouth"
                        init="الخيار=1"
                        bind={{ الخيار: 'avatar2/mouth' }}
                        className="absolute left-[0px] w-[60px] top-[-0.75px] h-[60px]"
                      >
                        <div className="absolute left-[0px] w-[60px] top-[-0.75px] h-[60px]">
                          <div className="absolute left-[0px] w-[60px] top-[0px] bottom-[0px]">
                            <div
                              className="absolute left-[23.63px] w-[12.75px] top-[38.14px] h-[4.73px]"
                              style={{
                                background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`,
                                mixBlendMode: 'multiply',
                              }}
                            />
                          </div>
                        </div>
                      </Swap>
                      <Swap
                        id={'63h-profile-achievements/I1017:33523;626:2457'}
                        scale={[160, 160, 0.375, 0.375]}
                        set="avatar-accessory"
                        init="الخيار=0"
                        bind={{ الخيار: 'avatar2/accessory' }}
                        className="absolute left-[0px] w-[60px] top-[-2.62px] h-[60px]"
                      >
                        <div className="absolute left-[0px] w-[60px] top-[-2.62px] h-[60px]">
                          <div className="absolute left-[0px] w-[60px] top-[0px] bottom-[0px]" />
                        </div>
                      </Swap>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 flex flex-col items-start">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[18px] text-text-action">
                    وسام الأسبوع السادس
                  </p>
                  <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[30px] text-text-primary">
                    متميزة الأسبوع
                  </p>
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
                    معسكر تصميم تجربة المستخدم
                  </p>
                </div>
              </div>
              <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-action-primary rounded-[10px]">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">
                  13 - 17 ديسمبر
                </p>
              </div>
            </div>
            <p className="shrink-0 relative text-right whitespace-nowrap text-[13px] font-semibold leading-[20px] text-text-primary">
              ليش تميّزتِ؟
            </p>
            <div className="relative w-full shrink-0 flex flex-wrap gap-[6px] justify-start items-start">
              <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[10px] pl-[10px] bg-surface-card rounded-[8px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[18px] text-text-action">
                  سلّمت المهام قبل الموعد
                </p>
              </div>
              <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[10px] pl-[10px] bg-surface-card rounded-[8px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[18px] text-text-action">
                  حضور كامل 5 من 5
                </p>
              </div>
              <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[10px] pl-[10px] bg-surface-card rounded-[8px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[18px] text-text-action">
                  سلسلة 6 أيام
                </p>
              </div>
            </div>
            <Button
              v="soft-default-compact"
              className="relative w-full min-h-[44px] shrink-0"
              t={['شاركي إنجازك']}
              a={[
                [
                  set('toast/title', 'تم نسخ الرابط'),
                  set('toast/body', 'الصقه في أي مكان لمشاركته.'),
                  open('00c-shared-toastoverlay', 'fade'),
                ],
              ]}
            />
          </Tap>
        )}
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Art name="award-48" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                معسكر الحوسبة السحابية
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">صدرت 29 أكتوبر 2026</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Button
              v="soft-default-compact"
              className="relative flex-1 min-w-0 min-h-[44px]"
              t={['عرض الشهادة']}
              a={[[go('63h2-profile-certificate', 'forward')]]}
            />
            <Button
              v="secondary-default-compact"
              className="relative flex-1 min-w-0 min-h-[44px]"
              t={['مشاركة']}
              a={[
                [
                  set('toast/title', 'تم نسخ الرابط'),
                  set('toast/body', 'الصقه في أي مكان لمشاركته.'),
                  open('00c-shared-toastoverlay', 'fade'),
                ],
              ]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Art name="award-48" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">برنامج أساسيات لينكس</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">صدرت 14 مايو 2026</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Button
              v="soft-default-compact"
              className="relative flex-1 min-w-0 min-h-[44px]"
              t={['عرض الشهادة']}
              a={[[go('63h2-profile-certificate', 'forward')]]}
            />
            <Button
              v="secondary-default-compact"
              className="relative flex-1 min-w-0 min-h-[44px]"
              t={['مشاركة']}
              a={[
                [
                  set('toast/title', 'تم نسخ الرابط'),
                  set('toast/body', 'الصقه في أي مكان لمشاركته.'),
                  open('00c-shared-toastoverlay', 'fade'),
                ],
              ]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <SectionHeader
            v="on"
            className="relative w-full min-h-[44px] shrink-0"
            t={['الشارات', 'عرض المزيد']}
            a={[[set('nav/badges-from', 'achievements'), go('33-trainee-badgeladder-default', 'forward')]]}
          />
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <Tap
              className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-center"
              on={[go('63h3-profile-achievements-badges', 'fade')]}
            >
              <AchievementBadge v="unlocked-3" className="relative w-[88px] h-[88px] shrink-0" t={['طالب', 'معسكر']} />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">التأسيسي</p>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-center"
              on={[go('63h3-profile-achievements-badges', 'fade')]}
            >
              <AchievementBadge v="unlocked-3" className="relative w-[88px] h-[88px] shrink-0" t={['طالب', 'معسكر']} />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الممارس</p>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-center"
              on={[go('63h3-profile-achievements-badges', 'fade')]}
            >
              <AchievementBadge v="current-2" className="relative w-[88px] h-[88px] shrink-0" t={['طالب', 'معسكر']} />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المتقدم</p>
            </Tap>
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
