/** EN-64-Settings — Figma 820:19164 */
import { Art, Screen, GuideRow, StatusBarSpace, Tap } from '../ui';
import { go, theme } from '../lib/actions';

export default function ScreenEn64Settings() {
  return (
    <Screen name="en-64-settings" dir="ltr" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute right-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] items-center pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[go('en-63a-account', 'fade')]}
          label="رجوع"
        >
          <Art
            name="chevron-right-24"
            className="relative shrink-0 text-text-primary"
            style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
          />
        </Tap>
        <p className="flex-1 min-w-0 text-left text-[20px] font-bold leading-[28px] text-text-primary">Settings</p>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-secondary">Display</p>
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]"
            on={[go('en-64d-settings-language', 'fade')]}
          >
            <Art name="globe-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Language</p>
            </div>
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">English</p>
          </Tap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Tap className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]" on={[theme()]}>
            <Art name="moon" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Dark mode</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                Switch between light and dark
              </p>
            </div>
            <div className="relative w-[48px] shrink-0 h-[28px] bg-border-strong rounded-full overflow-hidden">
              <div className="absolute left-[2px] w-[24px] top-[2px] h-[24px] bg-text-on-action rounded-full" />
            </div>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-secondary">Notifications</p>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Registration status</p>
            </div>
            <div className="relative w-[48px] shrink-0 h-[28px] bg-action-primary rounded-full overflow-hidden">
              <div className="absolute left-[22px] w-[24px] top-[2px] h-[24px] bg-text-on-action rounded-full" />
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-17" className="absolute left-[1.67px] top-[1.67px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                New activities in my fields
              </p>
            </div>
            <div className="relative w-[48px] shrink-0 h-[28px] bg-action-primary rounded-full overflow-hidden">
              <div className="absolute left-[22px] w-[24px] top-[2px] h-[24px] bg-text-on-action rounded-full" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-secondary">Bus</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-end items-center pt-[8px] pb-[8px] overflow-hidden">
              <Art name="bus" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Bus alerts</p>
                <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                  We alert you 10 minutes before it arrives
                </p>
              </div>
              <div className="relative w-[48px] shrink-0 h-[28px] bg-action-primary rounded-full overflow-hidden">
                <div className="absolute left-[22px] w-[24px] top-[2px] h-[24px] bg-text-on-action rounded-full" />
              </div>
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
              Choose the right time to get alerts
            </p>
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
              <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
                <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">From</p>
                <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-end items-center pr-[12px] pl-[12px] bg-surface-base rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
                  <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">9:00 AM</p>
                  <Art name="clock-2" className="relative text-icon-default" />
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
                <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">To</p>
                <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-end items-center pr-[12px] pl-[12px] bg-surface-base rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
                  <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">3:00 PM</p>
                  <Art name="clock-2" className="relative text-icon-default" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-secondary">Security</p>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="face-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Sign in with Face ID</p>
            </div>
            <div className="relative w-[48px] shrink-0 h-[28px] bg-action-primary rounded-full overflow-hidden">
              <div className="absolute left-[22px] w-[24px] top-[2px] h-[24px] bg-text-on-action rounded-full" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-secondary">Help</p>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="help" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">FAQ</p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="message-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Support</p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
        </div>
        <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-text-error">
          <Art name="log-out-20" className="relative text-text-error" />
          <p className="shrink-0 text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">Sign out</p>
        </div>
        <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-secondary">Version 1.0</p>
        <div className="relative w-full wide-row h-[40px] shrink-0 overflow-hidden" />
        <GuideRow />
      </div>
    </Screen>
  );
}
