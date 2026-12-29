/** EN-23-Trainee-Home — Figma 820:19396 */
import { Art, Screen, StatusBarSpace, Swap, TabBar, Tap, img } from '../ui';
import { go, open, set } from '../lib/actions';
import { AssistantButton, CoverAi, CoverCyber, CoverData, CoverWeb } from '../design-system/components';

export default function ScreenEn23TraineeHome() {
  return (
    <Screen name="en-23-trainee-home" dir="ltr" size="wide" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <div className="absolute inset-x-0 top-[calc(131px+var(--dt))] bottom-0 flex flex-col items-start overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pr-[20px] pl-[20px]">
          <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center">
            <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">My current bootcamp</p>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute right-[54px] w-[22px] top-[86px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute right-[88px] w-[18px] top-[108px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute right-[68px] w-[26px] top-[124px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <p className="w-full shrink-0 relative text-left text-[20px] font-bold leading-[28px] text-text-primary">UX Design Bootcamp</p>
            <p className="w-full shrink-0 relative text-left text-[14px] font-normal leading-[20px] text-text-primary">
              Nov 8 – Dec 31 · Week 6 of 8
            </p>
            <div
              className="relative min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary"
              style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
            >
              <Art name="award" className="relative text-text-on-inverse" />
              <p className="shrink-0 text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
                Bootcamp page
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[28px] items-end pt-[28px] pb-[24px] overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
            <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center">
              <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Your daily streak</p>
            </div>
            <div
              className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-[#6b54e538] overflow-hidden"
              style={{
                background:
                  'linear-gradient(-90deg, color-mix(in srgb, var(--streak-wash) 35%, transparent) 0%, var(--streak-wash) 100%), linear-gradient(var(--surface-card), var(--surface-card))',
              }}
            >
              <div className="absolute right-[44px] w-[14px] top-[0px] h-[14px] bg-surface-brand-soft opacity-[0.9]" />
              <div className="absolute right-[0px] w-[22px] top-[44px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
              <div className="absolute right-[22px] w-[22px] top-[22px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
              <div className="absolute right-[0px] w-[22px] top-[0px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
              <div className="relative w-full shrink-0 flex justify-between items-center">
                <div className="relative shrink-0 flex gap-[12px] justify-end items-center">
                  <Art name="streak-flame" className="relative" />
                  <div className="relative shrink-0 min-h-[58px] flex flex-col justify-end items-start overflow-hidden">
                    <p className="shrink-0 text-left whitespace-nowrap text-[18px] font-bold leading-[28px] text-text-primary">
                      6 days in a row
                    </p>
                    <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
                      Keep going, day 7 is next
                    </p>
                  </div>
                </div>
                <Art name="shape-46" className="relative shrink-0 text-action-primary" />
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-[#6b54e526]" />
              <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
                <div className="relative shrink-0 flex flex-col gap-[2px] items-start overflow-hidden">
                  <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[22px] text-text-action">
                    Today's question is ready
                  </p>
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
                    One minute keeps your streak
                  </p>
                </div>
                <div className="relative shrink-0 flex justify-end items-start pt-[8px] pb-[8px] pr-[16px] pl-[16px] bg-action-primary rounded-[10px] overflow-hidden">
                  <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[22px] text-text-on-action">Start</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
              <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center">
                <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                  This week's highlights
                </p>
                <div className="relative shrink-0 min-h-[44px] flex items-center">
                  <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                    <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                      See all
                    </p>
                    <Art
                      name="arrow-left"
                      className="relative shrink-0 text-text-action"
                      style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
              <div className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[14px] items-start pt-[18px] pb-[18px] pr-[18px] pl-[18px] bg-surface-base rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                <div className="absolute left-[16px] w-[30px] top-[6px] h-[30px] bg-surface-brand-soft rounded-[4px]" />
                <div className="absolute left-[52px] w-[18px] top-[30px] h-[18px] bg-surface-brand-soft rounded-[4px]" />
                <div className="absolute left-[264px] w-[24px] top-[150px] h-[24px] bg-surface-brand-soft rounded-[4px]" />
                <div className="relative w-full shrink-0 flex justify-between items-end overflow-hidden">
                  <div className="relative shrink-0 flex flex-col items-start overflow-hidden">
                    <p className="shrink-0 text-left whitespace-nowrap text-[13px] font-medium leading-[20px] text-text-action">
                      Bootcamp students
                    </p>
                    <p className="shrink-0 text-left whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-action">Top stars</p>
                  </div>
                  <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-action-primary rounded-[10px] overflow-hidden">
                    <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">
                      Dec 20 – 24
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start pt-[14px]">
                  <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                    <p className="shrink-0 relative text-left whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                      Designer
                    </p>
                    <p className="shrink-0 relative text-left whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                      Sarah
                    </p>
                    <div
                      className="absolute origin-top-left w-[36px] h-[36px] left-[8px] top-[-18px] bg-type-meet rounded-[11px] overflow-hidden"
                      style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
                    >
                      <div
                        className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                        style={{ background: `url(${img('girls-avatars')}) 99.61% 99.85% / 204.08% 207.38% no-repeat` }}
                      />
                    </div>
                  </div>
                  <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                    <p className="shrink-0 relative text-left whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                      Designer
                    </p>
                    <p className="shrink-0 relative text-left whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                      Lama
                    </p>
                    <div
                      className="absolute origin-top-left w-[36px] h-[36px] left-[8px] top-[-18px] bg-type-program rounded-[11px] overflow-hidden"
                      style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
                    >
                      <div
                        className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                        style={{ background: `url(${img('girls-avatars')}) 99.61% 0% / 204.08% 207.38% no-repeat` }}
                      />
                    </div>
                  </div>
                  <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                    <p className="shrink-0 relative text-left whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                      Designer
                    </p>
                    <p className="shrink-0 relative text-left whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                      Leena
                    </p>
                    <div
                      className="absolute origin-top-left w-[36px] h-[36px] left-[8px] top-[-18px] bg-type-camp rounded-[11px] overflow-hidden"
                      style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
                    >
                      <div
                        className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                        style={{ background: `url(${img('girls-avatars')}) 0% 99.85% / 204.08% 207.38% no-repeat` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-surface-brand-strong rounded-[20px] overflow-hidden">
                <div className="absolute left-[252px] w-[22px] top-[22px] h-[22px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[232px] w-[18px] top-[40px] h-[18px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[246px] w-[26px] top-[62px] h-[26px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
                <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-motif-on-brand rounded-[6px] overflow-hidden">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">Meetup</p>
                </div>
                <p className="w-[256px] shrink-0 relative text-left text-[18px] font-bold leading-[28px] text-text-on-action">
                  Cybersecurity alumni meetup
                </p>
                <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
                <p className="w-[256px] shrink-0 relative text-left text-[14px] font-normal leading-[22px] text-text-on-brand-muted">
                  Thursday · 7:00 PM · Theater
                </p>
              </div>
              <div className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-teal-soft rounded-[20px] overflow-hidden">
                <div className="absolute left-[252px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[232px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[246px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-teal-text">Expo</p>
                </div>
                <p className="w-[256px] shrink-0 relative text-left text-[18px] font-bold leading-[28px] text-theme-teal-text">
                  Graduate projects expo
                </p>
                <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
                <p className="w-[256px] shrink-0 relative text-left text-[14px] font-normal leading-[22px] text-text-secondary">
                  Sunday · 4:00 PM · Main lobby
                </p>
              </div>
              <div className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-blue-soft rounded-[20px] overflow-hidden">
                <div className="absolute left-[252px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[232px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[246px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-blue-text">Event</p>
                </div>
                <p className="w-[256px] shrink-0 relative text-left text-[18px] font-bold leading-[28px] text-theme-blue-text">
                  Open workshop: Intro to Prototyping
                </p>
                <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
                <p className="w-[256px] shrink-0 relative text-left text-[14px] font-normal leading-[22px] text-text-secondary">
                  Tuesday · 10:00 AM · Room 2
                </p>
              </div>
              <div className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-rose-soft rounded-[20px] overflow-hidden">
                <div className="absolute left-[252px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[232px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="absolute left-[246px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
                <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-rose-text">News</p>
                </div>
                <p className="w-[256px] shrink-0 relative text-left text-[18px] font-bold leading-[28px] text-theme-rose-text">
                  Today's workshop moved
                </p>
                <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
                <p className="w-[256px] shrink-0 relative text-left text-[14px] font-normal leading-[22px] text-text-secondary">
                  Now in Room 5 instead of Room 3
                </p>
              </div>
            </div>
            <Art name="shape-47" className="relative shrink-0" />
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
              <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center">
                <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Upcoming expos</p>
                <div className="relative shrink-0 min-h-[44px] flex items-center">
                  <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                    <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                      See all
                    </p>
                    <Art
                      name="arrow-left"
                      className="relative shrink-0 text-text-action"
                      style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
              <div className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                <div
                  className="relative w-full h-[198px] shrink-0"
                  style={{ background: `url(${img('saif-expo')}) center / cover no-repeat` }}
                />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex gap-[8px] items-start overflow-hidden">
                    <div className="relative shrink-0 h-[24px] flex gap-[4px] items-center pr-[10px] pl-[10px] bg-surface-motif rounded-full">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">Expo</p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex gap-[4px] items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                    </div>
                  </div>
                  <p className="w-full shrink-0 text-left text-[20px] font-bold leading-[28px] text-text-primary">SAIF Expo</p>
                  <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                    Security and innovation expo and competition, in person in Riyadh
                  </p>
                  <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]">
                    <p className="shrink-0 text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
                      Register
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                <div className="relative w-full h-[198px] shrink-0 bg-surface-brand-strong" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex gap-[8px] items-start overflow-hidden">
                    <div className="relative shrink-0 h-[24px] flex gap-[4px] items-center pr-[10px] pl-[10px] bg-surface-motif rounded-full">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">
                        Hackathon
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex gap-[4px] items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Soon</p>
                    </div>
                  </div>
                  <p className="w-full shrink-0 text-left text-[20px] font-bold leading-[28px] text-text-primary">AI Hackathon</p>
                  <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                    A 48-hour challenge to build AI solutions
                  </p>
                  <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]">
                    <p className="shrink-0 text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
                      Remind me when it opens
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
              <Tap className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] items-center" on={[go('en-10-discover', 'fade')]}>
                <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                  Bootcamps for your field
                </p>
                <div className="relative shrink-0 min-h-[44px] flex items-center">
                  <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                    <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">
                      See all
                    </p>
                    <Art
                      name="arrow-left"
                      className="relative shrink-0 text-text-action"
                      style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
                    />
                  </div>
                </div>
              </Tap>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
              <Tap
                className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
                on={[go('en-13-bootcamp-details', 'fade')]}
              >
                <CoverAi v="default" className="relative w-full h-[100px] shrink-0" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex justify-between items-center">
                    <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                        Program
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                    </div>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                    <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                      Interaction and Motion Design Program
                    </p>
                    <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                      2 weeks, in person in Riyadh
                    </p>
                  </div>
                  <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                    Starts Sunday, March 21
                  </p>
                </div>
              </Tap>
              <Tap
                className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
                on={[go('en-13-bootcamp-details', 'fade')]}
              >
                <CoverCyber v="default" className="relative w-full h-[100px] shrink-0" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex justify-between items-center">
                    <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-program rounded-full overflow-hidden">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                        Bootcamp
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                    </div>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                    <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                      UX Research Bootcamp
                    </p>
                    <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                      8 weeks, in person in Riyadh
                    </p>
                  </div>
                  <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                    Starts Sunday, March 14
                  </p>
                </div>
              </Tap>
              <Tap
                className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
                on={[go('en-13-bootcamp-details', 'fade')]}
              >
                <CoverWeb v="default" className="relative w-full h-[100px] shrink-0" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex justify-between items-center">
                    <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                        Program
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                    </div>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                    <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                      Design Systems Program
                    </p>
                    <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">3 weeks, online</p>
                  </div>
                  <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                    Starts Sunday, March 7
                  </p>
                </div>
              </Tap>
              <Tap
                className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
                on={[go('en-13-bootcamp-details', 'fade')]}
              >
                <CoverData v="default" className="relative w-full h-[100px] shrink-0" />
                <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                  <div className="relative w-full shrink-0 flex justify-between items-center">
                    <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                        Bootcamp
                      </p>
                    </div>
                    <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                      <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                    </div>
                  </div>
                  <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                    <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                      Front-End Development Bootcamp
                    </p>
                    <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                      12 weeks, in person in Riyadh
                    </p>
                  </div>
                  <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                    Starts Sunday, February 14
                  </p>
                </div>
              </Tap>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <div className="absolute inset-x-0 top-0 bleed-bar flex flex-col items-start bg-theme-soft">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[8px] items-center pt-[8px] pb-[16px] pr-[20px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] bg-surface-motif rounded-[20px] overflow-hidden"
            on={[
              set('nav/single-from', 'trainee'),
              set('user/name', 'شهد العتيبي'),
              open('sheet-44d-shared-accountswitcher-single', 'sheet'),
            ]}
            label="شخصية المستخدم"
          >
            <Swap
              id={'en-23-trainee-home/I820:19869;626:2451'}
              scale={[160, 160, 0.275, 0.275]}
              set="avatar-hair-female"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/hair-f' }}
              className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
            >
              <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
                <div
                  className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]"
                  style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
                />
              </div>
            </Swap>
            <Swap
              id={'en-23-trainee-home/I820:19869;626:2453'}
              scale={[160, 160, 0.275, 0.275]}
              set="avatar-eyes"
              init="الخيار=5"
              bind={{ الخيار: 'avatar2/eyes' }}
              className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
            >
              <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
                <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[24.01px] w-[2.89px] top-[26.34px] h-[1.6px] bg-[#ffffff] rounded-full" />
                  <div className="absolute left-[17.56px] w-[2.6px] top-[26.34px] h-[1.6px] bg-[#ffffff] rounded-full" />
                  <div
                    className="absolute left-[14.3px] w-[15.4px] top-[22.5px] h-[6.29px]"
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'en-23-trainee-home/I820:19869;626:2455'}
              scale={[160, 160, 0.275, 0.275]}
              set="avatar-mouth"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/mouth' }}
              className="absolute left-[0px] w-[44px] top-[-0.55px] h-[44px]"
            >
              <div className="absolute left-[0px] w-[44px] top-[-0.55px] h-[44px]">
                <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]">
                  <div
                    className="absolute left-[17.33px] w-[9.35px] top-[27.97px] h-[3.47px]"
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'en-23-trainee-home/I820:19869;626:2457'}
              scale={[160, 160, 0.275, 0.275]}
              set="avatar-accessory"
              init="الخيار=0"
              bind={{ الخيار: 'avatar2/accessory' }}
              className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]"
            >
              <div className="absolute left-[0px] w-[44px] top-[-1.92px] h-[44px]">
                <div className="absolute left-[0px] w-[44px] top-[0px] bottom-[0px]" />
              </div>
            </Swap>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 flex flex-col items-start"
            on={[
              set('nav/single-from', 'trainee'),
              set('user/name', 'شهد العتيبي'),
              open('sheet-44d-shared-accountswitcher-single', 'sheet'),
            ]}
          >
            <p className="w-full shrink-0 text-left font-plex text-[20px] font-bold leading-[28px] text-text-primary">Hello Shahad</p>
            <p className="w-full shrink-0 text-left font-plex text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
              Sunday, December 20
            </p>
          </Tap>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-action-primary rounded-[14px] overflow-hidden"
            on={[set('nav/qr-from', 'trainee'), set('user/home', 'trainee'), go('24-trainee-barcode-online', 'back')]}
            label="رمز QR"
          >
            <Art name="qr" className="relative text-text-on-action" />
          </Tap>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px]"
            on={[set('nav/notifications-from', 'trainee'), set('user/home', 'trainee'), go('61-shared-notifications-default', 'fade')]}
            label="الإشعارات"
          >
            <div className="absolute left-[10px] w-[24px] top-[10px] h-[24px]">
              <Art name="vector" className="absolute left-[3px] top-[2px] text-text-primary" />
            </div>
            <div className="absolute left-[10px] w-[8px] top-[10px] h-[8px] bg-status-alert rounded-full" />
          </Tap>
        </div>
      </div>
      <AssistantButton v="default-2" className="absolute right-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]" />
      <TabBar
        active={0}
        items={[
          { label: 'Home', icon: 'house', on: [] },
          { label: 'Discover', icon: 'compass', on: [go('en-10-discover', 'fade')] },
          { label: 'Programs', icon: 'route', on: [go('en-63b-programs', 'fade')] },
          { label: 'Account', icon: 'user', on: [go('en-63a-account', 'fade')] },
        ]}
      />
    </Screen>
  );
}
