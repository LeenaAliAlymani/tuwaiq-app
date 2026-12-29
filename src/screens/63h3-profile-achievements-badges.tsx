/** 63h3-Profile-Achievements-Badges — Figma 934:37932 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, ref, when, eq, neq, and } from '../lib/actions';
import { AchievementBadge, StatusTag, TopBar } from '../design-system/components';

export default function Screen63h3ProfileAchievementsBadges() {
  return (
    <Screen name="63h3-profile-achievements-badges" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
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
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[4px] pr-[4px] pl-[4px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <Tap
            className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full"
            on={[go('63h-profile-achievements', 'fade')]}
          >
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-secondary">الشهادات</p>
          </Tap>
          <div className="relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center bg-action-primary rounded-full">
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">الشارات</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">الشارة التالية: المتقدم</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">حصلت على شارتين من 5.</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <div className="relative w-full shrink-0 flex gap-[16px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[16px]">
            <div className="relative w-[72px] shrink-0 flex flex-col items-center">
              <AchievementBadge v="locked" className="relative w-[72px] h-[72px] shrink-0" t={['طالب', 'معسكر']} />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-secondary">القائد</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">بعد شارة الخبير</p>
            </div>
            <StatusTag v="neutral" className="relative shrink-0 h-[24px]" t={['مقفلة']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[16px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[16px]">
            <div className="relative w-[72px] shrink-0 flex flex-col items-center">
              <AchievementBadge v="locked" className="relative w-[72px] h-[72px] shrink-0" t={['طالب', 'معسكر']} />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-secondary">الخبير</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">بعد شارة المتقدم</p>
            </div>
            <StatusTag v="neutral" className="relative shrink-0 h-[24px]" t={['مقفلة']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[16px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-[72px] shrink-0 flex flex-col items-center">
              <AchievementBadge v="current" className="relative w-[72px] h-[72px] shrink-0" t={['طالب', 'معسكر']} />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">المتقدم</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
                اجتز اختبار المستوى المتقدم
              </p>
            </div>
            <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['التالية']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[16px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[16px]">
            <div className="relative w-[72px] shrink-0 flex flex-col items-center">
              <AchievementBadge v="unlocked-2" className="relative w-[72px] h-[72px] shrink-0" t={['طالب', 'معسكر']} />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الممارس</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">حصلت عليها اليوم</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['مفتوحة']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[16px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[16px]">
            <div className="relative w-[72px] shrink-0 flex flex-col items-center">
              <AchievementBadge v="unlocked-2" className="relative w-[72px] h-[72px] shrink-0" t={['طالب', 'معسكر']} />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">التأسيسي</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">حصلت عليها 26 نوفمبر</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['مفتوحة']} />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <Art name="award" className="relative text-icon-default" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
            تحصل على الشارة باجتياز اختبارها، وتجدّدها كل 3 سنوات.
          </p>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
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
