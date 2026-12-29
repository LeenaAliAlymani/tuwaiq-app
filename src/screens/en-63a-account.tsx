/** EN-63a-Account — Figma 822:18521 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go } from '../lib/actions';
import { AssistantButton, AvatarCharacter } from '../design-system/components';

export default function ScreenEn63aAccount() {
  return (
    <Screen name="en-63a-account" dir="ltr" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute right-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-left text-[24px] font-bold leading-[32px] text-text-primary">Account</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[go('en-64-settings', 'fade')]}
            label="الإعدادات"
          >
            <Art name="settings-2" className="relative text-text-primary" />
          </Tap>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[8px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] items-center">
          <AvatarCharacter
            v="default-8"
            className="relative w-[96px] shrink-0 h-[96px]"
            t={[
              'en-63a-account/I822:18537;626:2451',
              'en-63a-account/I822:18537;626:2453',
              'en-63a-account/I822:18537;626:2455',
              'en-63a-account/I822:18537;626:2457',
            ]}
          />
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-left text-[20px] font-bold leading-[28px] text-text-primary">Shahad Alotaibi</p>
            <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">shahad@example.com</p>
            <div className="relative w-[8px] h-[8px] shrink-0 overflow-hidden" />
            <div className="relative w-[160px] min-h-[44px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <p className="shrink-0 text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                Customize avatar
              </p>
            </div>
          </div>
          <Art name="pencil-2" className="absolute left-[66px] top-[68px]" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-brand-strong rounded-[16px] overflow-hidden">
          <Art name="star-48" className="relative" />
          <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
            <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-on-action">Star of the week</p>
            <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-on-brand-muted">
              UX Design Bootcamp, December 13 to 17
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center">
            <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">My profile</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="award-2" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Achievements</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                Certificates and badges
              </p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="megaphone" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Updates</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                The latest from the academy
              </p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="calendar-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Appointments</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                Upcoming sessions and demos
              </p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="id-card-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Resume</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                Summary, skills and training
              </p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center">
            <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Account</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-11" className="absolute left-[3.33px] top-[2.5px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Personal details</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">Name, contact and ID</p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="heart-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Favorites</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">2 saved activities</p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton v="default-2" className="absolute right-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]" />
      <TabBar
        active={3}
        items={[
          { label: 'Home', icon: 'house', on: [go('en-23-trainee-home', 'fade')] },
          { label: 'Discover', icon: 'compass', on: [go('en-10-discover', 'fade')] },
          { label: 'Programs', icon: 'route', on: [go('en-63b-programs', 'fade')] },
          { label: 'Account', icon: 'user', on: [] },
        ]}
      />
    </Screen>
  );
}
