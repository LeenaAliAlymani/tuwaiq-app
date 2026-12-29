/** EN-63b-Programs — Figma 822:18303 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go } from '../lib/actions';
import { AssistantButton } from '../design-system/components';

export default function ScreenEn63bPrograms() {
  return (
    <Screen name="en-63b-programs" dir="ltr" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute right-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-left text-[24px] font-bold leading-[32px] text-text-primary">Programs</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[8px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] items-center">
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-action-primary rounded-full">
            <Art name="check-2" className="relative text-text-on-action" />
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">All</p>
          </div>
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">Bootcamps</p>
          </div>
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">Registrations</p>
          </div>
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">Certificates</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
          <div className="absolute right-[54px] w-[22px] top-[122px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute right-[88px] w-[18px] top-[144px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute right-[68px] w-[26px] top-[160px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="relative w-full shrink-0 flex gap-[8px] items-center">
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">Your current bootcamp</p>
          </div>
          <p className="w-full shrink-0 relative text-left text-[20px] font-bold leading-[28px] text-text-primary">UX Design Bootcamp</p>
          <p className="w-full shrink-0 relative text-left text-[14px] font-normal leading-[20px] text-text-primary">80% complete</p>
          <Tap
            className="relative min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary"
            style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
            on={[go('en-23-trainee-home', 'fade')]}
          >
            <p className="shrink-0 text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
              Open bootcamp
            </p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center">
            <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">My registrations</p>
          </div>
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]"
            on={[go('en-13-bootcamp-details', 'fade')]}
          >
            <Art name="requests" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                AI Engineering Bootcamp
              </p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">Registration received</p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </Tap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="requests" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">All my programs</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                Status and rating for each program
              </p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center">
            <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">My certificates</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="award-2" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                Certificates and badges
              </p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">3 certificates</p>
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
        active={2}
        items={[
          { label: 'Home', icon: 'house', on: [go('en-23-trainee-home', 'fade')] },
          { label: 'Discover', icon: 'compass', on: [go('en-10-discover', 'fade')] },
          { label: 'Programs', icon: 'route', on: [] },
          { label: 'Account', icon: 'user', on: [go('en-63a-account', 'fade')] },
        ]}
      />
    </Screen>
  );
}
