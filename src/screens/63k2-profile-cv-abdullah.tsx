/** 63k2-Profile-CV-Abdullah — Figma 650:31476 */
import { say } from '../app/people';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, when, url, ref, eq } from '../lib/actions';
import { AvatarCharacter, StatusTag, TopBar } from '../design-system/components';

export default function Screen63k2ProfileCvAbdullah() {
  return (
    <Screen name="63k2-profile-cv-abdullah" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['السيرة الذاتية']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'back')]],
              [true, [go('63-shared-profile-roleswitcher', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <AvatarCharacter
            v="default"
            className="relative w-[96px] shrink-0 h-[96px]"
            t={[
              '63k2-profile-cv-abdullah/I650:31716;626:2462',
              '63k2-profile-cv-abdullah/I650:31716;675:3676',
              '63k2-profile-cv-abdullah/I650:31716;626:2466',
              '63k2-profile-cv-abdullah/I650:31716;626:2468',
            ]}
          />
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{say('عبدالله العمري')}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">مدرب تجربة المستخدم</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نبذة</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            مدرب في أكاديمية طويق، يتابع المتدربين ويطوّر محتوى المعسكرات.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المهارات</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['الواجهات']} />
            <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['تجربة المستخدم']} />
            <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['التدريب']} />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الخبرات</p>
          <div className="relative w-full shrink-0 flex flex-col items-end overflow-hidden">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              مدرب معسكر تصميم تجربة المستخدم
            </p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">أكاديمية طويق، 2026</p>
          </div>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-full min-h-[48px] flex gap-[8px] justify-center items-center bg-action-primary rounded-[12px]"
          on={[url('https://tuwaiq.edu.sa/')]}
        >
          <Art name="globe-20" className="relative text-text-on-action" />
          <p className="whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">تعديل السيرة على الموقع</p>
        </Tap>
      </div>
    </Screen>
  );
}
