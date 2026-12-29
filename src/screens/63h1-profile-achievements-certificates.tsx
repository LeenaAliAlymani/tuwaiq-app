/** 63h1-Profile-Achievements-Certificates — Figma 1608:55709 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, open, set, when, ref, eq } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';
import { AchievementTabs } from '../ui/AchievementTabs';

export default function Screen63h1ProfileAchievementsCertificates() {
  return (
    <Screen name="63h1-profile-achievements-certificates" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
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
        <AchievementTabs active="certificates" />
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
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
