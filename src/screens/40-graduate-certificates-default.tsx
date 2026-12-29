/** 40-Graduate-Certificates-Default — Figma 168:2800 */
import { Art, Screen, StatusBarSpace, TabBar } from '../ui';
import { go, open, ref, set, when, eq, neq, and } from '../lib/actions';
import { AchievementBadge, Button, SectionHeader, TopBar } from '../design-system/components';

export default function Screen40GraduateCertificatesDefault() {
  return (
    <Screen name="40-graduate-certificates-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['شهاداتي وشاراتي']}
        a={[
          [
            when([eq(ref('nav/certificates-from'), 'journeys'), [go('63b-shared-journeys-default', 'back')]], [true, []]),
            when([eq(ref('nav/certificates-from'), 'assistant'), [go('70b-shared-assistant-answer', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-full">
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">الشهادات</p>
          </div>
          <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full">
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">الشارات</p>
          </div>
        </div>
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
              a={[[set('nav/certificate-from', 'certificates'), go('41-graduate-certificate-details', 'forward')]]}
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
              a={[[set('nav/certificate-from', 'certificates'), go('41-graduate-certificate-details', 'forward')]]}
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
            a={[[set('nav/badges-from', 'certificates'), go('33-trainee-badgeladder-default', 'forward')]]}
          />
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-center">
              <AchievementBadge v="unlocked-3" className="relative w-[88px] h-[88px] shrink-0" t={['طالب', 'معسكر']} />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">التأسيسي</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-center">
              <AchievementBadge v="unlocked-3" className="relative w-[88px] h-[88px] shrink-0" t={['طالب', 'معسكر']} />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الممارس</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-center">
              <AchievementBadge v="current-2" className="relative w-[88px] h-[88px] shrink-0" t={['طالب', 'معسكر']} />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المتقدم</p>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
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
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          {
            label: 'اكتشف',
            icon: 'compass',
            on: [
              when([eq(ref('user/home'), 'guest'), [set('user/home', 'graduate')]], [true, []]),
              go('10-visitor-activities-all', 'fade'),
            ],
          },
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
