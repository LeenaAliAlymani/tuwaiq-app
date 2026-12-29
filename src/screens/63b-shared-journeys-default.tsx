/** 63b-Shared-Journeys-Default — Figma 260:6774 */
import { useRegistered } from '../app/activity';
import { useVar } from '../lib/store';
import { say } from '../app/people';
import { Art, Screen, StatusBarSpace, Show, Swap, TabBar, Tap } from '../ui';
import { go, set, mode, when, ref, eq } from '../lib/actions';
import { AssistantButton, Button, ListRow, SectionHeader, StatusTag } from '../design-system/components';
import { openAssistant } from '../data/assistant';

export default function Screen63bSharedJourneysDefault() {
  const role = String(useVar('user/home'));
  const coach = !['applicant', 'graduate', 'exec', 'guest'].includes(role); // عبدالله: مدرب وولي أمر
  const regs = useVar('journeys:show/reg');
  const mine = useRegistered();
  return (
    <Screen name="63b-shared-journeys-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">مبادراتي</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[8px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="bleed-rail flex gap-[8px] items-center">
          <Swap
            id={'63b-shared-journeys-default/260:6912'}
            set="filter-chip"
            init="State=Selected"
            bind={{ State: 'journeys:chip/1' }}
            className="relative shrink-0 min-h-[44px]"
            on={[mode('journeys', '1054:5')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
              on={[mode('journeys', '1054:5')]}
            >
              <Art name="check-2" className="relative text-text-on-action" />
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">الكل</p>
            </Tap>
          </Swap>
          <Swap
            id={'63b-shared-journeys-default/260:6911'}
            set="filter-chip"
            init="State=Default"
            bind={{ State: 'journeys:chip/2' }}
            t={{ label: 'المعسكرات' }}
            className="relative shrink-0 min-h-[44px]"
            on={[mode('journeys', '1054:6')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[mode('journeys', '1054:6')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">المعسكرات</p>
            </Tap>
          </Swap>
          <Swap
            id={'63b-shared-journeys-default/260:6910'}
            set="filter-chip"
            init="State=Default"
            bind={{ State: 'journeys:chip/3' }}
            t={{ label: 'التسجيلات' }}
            className="relative shrink-0 min-h-[44px]"
            on={[mode('journeys', '1054:7')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[mode('journeys', '1054:7')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">التسجيلات</p>
            </Tap>
          </Swap>
          <Swap
            id={'63b-shared-journeys-default/260:6909'}
            set="filter-chip"
            init="State=Default"
            bind={{ State: 'journeys:chip/4' }}
            t={{ label: 'الشهادات' }}
            className="relative shrink-0 min-h-[44px]"
            on={[mode('journeys', '1054:8')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[mode('journeys', '1054:8')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">الشهادات</p>
            </Tap>
          </Swap>
        </div>
        {coach && (
          <>
            <Show when="journeys:show/camp">
              <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
                <div className="absolute left-[54px] w-[22px] top-[122px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
                <div className="absolute left-[88px] w-[18px] top-[144px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
                <div className="absolute left-[68px] w-[26px] top-[160px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                  <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">معسكرك الحالي</p>
                  <StatusTag v="on-brand" className="relative shrink-0 h-[24px]" t={['مدرب']} />
                </div>
                <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">
                  معسكر تصميم تجربة المستخدم
                </p>
                <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">أنجزت 80%</p>
                <Button
                  v="inverse-default-full"
                  className="relative min-h-[48px] shrink-0"
                  t={['افتح المعسكر']}
                  a={[
                    [
                      set('nav/trainer-camp-from', 'journeys'),
                      set('nav/camp-from', 'journeys'),
                      when(
                        [eq(ref('user/home'), 'trainee'), [go('28-trainee-bootcamp-overview', 'forward')]],
                        [true, [go('50b-trainer-bootcamp-default', 'forward')]],
                      ),
                    ],
                  ]}
                />
              </div>
            </Show>
            <Show when="journeys:show/camp">
              <Tap
                className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                on={[set('nav/attendance-from', 'journeys'), go('26-trainee-attendancelog-default', 'forward')]}
              >
                <Art name="attend-2" className="relative" />
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نسبة غيابك 3%</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    يوم واحد من 30 يومًا مضت
                  </p>
                </div>
                <div className="relative w-[20px] shrink-0 h-[20px]">
                  <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
                </div>
              </Tap>
            </Show>
            <Show when="journeys:show/camp">
              <div className="relative w-full shrink-0 flex flex-col items-start">
                <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['مبادرات التابعين']} />
                <Show when="dependent/fahad-linked">
                  <ListRow
                    v="chevron-6"
                    className="relative w-full shrink-0"
                    t={['فهد', 'برمجة الألعاب، أنجز 10%']}
                    a={[[set('nav/child-from', 'journeys'), go('46-parent-childprofile-progress', 'forward')]]}
                  />
                </Show>
                <Show when="dependent/fahad-linked">
                  <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
                </Show>
                <Show when="dependent/noura-linked">
                  <ListRow
                    v="chevron-6"
                    className="relative w-full shrink-0"
                    t={['نورة', 'الأمن السيبراني، أنجزت 80%']}
                    a={[[set('nav/dependent-from', 'journeys'), go('69a-themes-dependenthome-noura', 'forward')]]}
                  />
                </Show>
              </div>
            </Show>
          </>
        )}
        <Show when="journeys:show/reg">
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['تسجيلاتي']} />
            {(coach || role === 'applicant') && (
              <>
                <ListRow
                  v="chevron-11"
                  className="relative w-full shrink-0"
                  t={coach ? ['معسكر هندسة تطبيقات الذكاء الاصطناعي', say('باسم نورة، وصلنا التسجيل')] : [mine.title, 'وصلنا التسجيل']}
                  a={[
                    coach
                      ? [set('nav/registrations-from', 'journeys'), go('48a-dependent-registrations-list', 'forward')]
                      : [go('20b-applicant-home-status', 'back')],
                  ]}
                />
                <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              </>
            )}
            <ListRow
              v="chevron-11"
              className="relative w-full shrink-0"
              t={['كل مبادراتي', 'الحالة والتقييم لكل مبادرة']}
              a={[[go('63f-profile-initiatives', 'forward')]]}
            />
          </div>
        </Show>
        {!coach && (
          <Show when="journeys:show/camp">
            {!regs && (
              <p className="w-full pt-[8px] text-right text-[14px] font-normal leading-[20px] text-text-secondary">ما عندك معسكر حالي.</p>
            )}
          </Show>
        )}
        <Show when="journeys:show/cert">
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['شهاداتي']} />
            {coach || role === 'graduate' ? (
              <ListRow
                v="chevron-9"
                className="relative w-full shrink-0"
                t={['الشهادات والشارات', '3 شهادات']}
                a={[[set('nav/certificates-from', 'journeys'), go('40-graduate-certificates-default', 'forward')]]}
              />
            ) : (
              <p className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                ما عندك شهادات حتى الآن. تظهر هنا بعد إنهاء أول برنامج.
              </p>
            )}
          </div>
        </Show>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'journeys'), ...openAssistant()]]}
      />
      <TabBar
        active={2}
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
              when([eq(ref('user/home'), 'new'), [go('23n-newuser-home-firstday', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          { label: 'اكتشف', icon: 'compass', on: [go('10-visitor-activities-all', 'fade')] },
          { label: 'مبادراتي', icon: 'route', on: [] },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09e-guest-profile', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
            ],
          },
        ]}
      />
    </Screen>
  );
}
