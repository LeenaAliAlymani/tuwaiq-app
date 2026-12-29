/** EN-64d-Settings-Language — Figma 822:18922 */
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go } from '../lib/actions';

export default function ScreenEn64dSettingsLanguage() {
  return (
    <Screen name="en-64d-settings-language" dir="ltr" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute right-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] items-center pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[go('en-64-settings', 'fade')]}
          label="رجوع"
        >
          <Art
            name="chevron-right-24"
            className="relative shrink-0 text-text-primary"
            style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
          />
        </Tap>
        <p className="flex-1 min-w-0 text-left text-[20px] font-bold leading-[28px] text-text-primary">Language</p>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
          Choose the app language. You can change it anytime.
        </p>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] items-center pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[go('64-shared-settings-default', 'fade')]}
          >
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">العربية</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">Arabic</p>
            </div>
            <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
          </Tap>
          <Tap
            className="relative w-full shrink-0 flex gap-[12px] items-center pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-brand-soft rounded-[16px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-focus overflow-hidden"
            on={[go('en-64-settings', 'fade')]}
          >
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">English</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">الإنجليزية</p>
            </div>
            <Art name="check-3" className="relative" />
          </Tap>
        </div>
      </div>
    </Screen>
  );
}
