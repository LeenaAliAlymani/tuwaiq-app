/** EN-10-Discover — Figma 820:20006 */
import { Art, Screen, Show, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, open, set } from '../lib/actions';
import {
  AssistantButton,
  CoverAi,
  CoverCloud,
  CoverCyber,
  FieldApps,
  FieldCloud,
  FieldCyber,
  FieldData,
  FieldExecutive,
  FieldMechatronics,
  FieldNetwork,
  FieldSoftware,
} from '../design-system/components';

export default function ScreenEn10Discover() {
  return (
    <Screen name="en-10-discover" dir="ltr" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute right-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-left text-[24px] font-bold leading-[32px] text-text-primary">What will you learn today?</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] items-center">
          <div className="relative flex-1 min-w-0 min-h-[48px] flex gap-[8px] items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <Art name="search" className="relative text-icon-default" />
            <p className="flex-1 min-w-0 text-left text-[16px] font-normal leading-[24px] text-text-secondary">Search programs</p>
          </div>
          <Art name="filter-48" className="relative" />
        </div>
        <div className="relative w-[373px] wide-row shrink-0 flex gap-[10px] items-start pr-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldApps v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">Software and Apps</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldCloud v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">Cloud Computing</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldData v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">Data Science and AI</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldSoftware v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">Software Engineering</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldMechatronics v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">Mechatronics</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldCyber v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">Cybersecurity</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldNetwork v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">Networks</p>
          </div>
          <div className="relative w-[104px] shrink-0 min-h-[104px] flex flex-col gap-[4px] justify-center items-center pr-[8px] pl-[8px] bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <FieldExecutive v="default" className="relative w-[46px] h-[46px] shrink-0" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-primary">Executive Programs</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] items-center overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-action-primary rounded-full">
            <Art name="check-2" className="relative text-text-on-action" />
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">All</p>
          </div>
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">Bootcamp</p>
          </div>
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">Program</p>
          </div>
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">Meetup</p>
          </div>
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">Webinar</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] items-start">
          <Art name="info" className="relative text-icon-default" />
          <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
            Bootcamps run 1 to 9 months, programs 1 to 3 weeks.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] items-center">
          <p className="flex-1 min-w-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Available activities</p>
          <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">Starting soon</p>
          <Art name="chevron-down-20" className="relative text-icon-default" />
        </div>
        <Show when="filter/show-camp">
          <Tap
            className="relative w-full shrink-0 card-cell flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[go('en-13-bootcamp-details', 'fade')]}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">Bootcamp</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                    AI Engineering Bootcamp
                  </p>
                </div>
              </div>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                21 weeks, in person in Riyadh
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">For adults</p>
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                  Starts Sunday, March 14
                </p>
                <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                </div>
              </div>
            </div>
            <Tap
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
              on={[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]}
              label="المفضلة"
            >
              <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
            </Tap>
          </Tap>
        </Show>
        <Show when="filter/show-prog">
          <div
            className="relative w-full shrink-0 card-cell flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
          >
            <CoverCyber v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-program rounded-full overflow-hidden">
                <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">Program</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                    Introduction to Cybersecurity
                  </p>
                </div>
              </div>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                2 weeks, in person in Riyadh
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">For adults</p>
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                  Starts Sunday, March 14
                </p>
                <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                </div>
              </div>
            </div>
            <Tap
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
              on={[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]}
              label="المفضلة"
            >
              <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
            </Tap>
          </div>
        </Show>
        <Show when="filter/show-camp">
          <div
            className="relative w-full shrink-0 card-cell flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">Bootcamp</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                    Modern Technologies and Virtual Worlds Bootcamp
                  </p>
                </div>
              </div>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                7 weeks, in person in Riyadh
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">For adults</p>
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                  Starts Sunday, January 10
                </p>
                <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                </div>
              </div>
            </div>
            <Tap
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
              on={[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]}
              label="المفضلة"
            >
              <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
            </Tap>
          </div>
        </Show>
        <Show when="filter/show-meet">
          <div
            className="relative w-full shrink-0 card-cell flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">Meetup</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                    AI Agents: The New Executive Generation
                  </p>
                  <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">AI Agents</p>
                </div>
              </div>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                1 day, in person in Riyadh
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">For adults</p>
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                  Wednesday, January 6, 7:00 PM
                </p>
                <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                </div>
              </div>
            </div>
            <Tap
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
              on={[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]}
              label="المفضلة"
            >
              <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
            </Tap>
          </div>
        </Show>
        <Show when="filter/show-meet">
          <div
            className="relative w-full shrink-0 card-cell flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
          >
            <CoverCloud v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">Meetup</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                    Tech Innovation and Sustainability for Better Living
                  </p>
                  <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">Tuwaiq Talk</p>
                </div>
              </div>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">1 day</p>
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">For adults</p>
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">Held on November 25</p>
                <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-border-default rounded-full">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">Closed</p>
                </div>
              </div>
            </div>
            <Tap
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
              on={[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]}
              label="المفضلة"
            >
              <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
            </Tap>
          </div>
        </Show>
        <Show when="filter/show-web">
          <div
            className="relative w-full shrink-0 card-cell flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">Webinar</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">
                    Technology and Value Creation
                  </p>
                  <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">Webinar</p>
                </div>
              </div>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">1 day, 7:00 PM</p>
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">For adults</p>
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] items-center">
                <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">Sunday, December 27</p>
                <div className="relative shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
                </div>
              </div>
            </div>
            <Tap
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
              on={[set('nav/login-from', 'discover'), open('sheet-09f-guest-loginrequired', 'sheet')]}
              label="المفضلة"
            >
              <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
            </Tap>
          </div>
        </Show>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton v="default-2" className="absolute right-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]" />
      <TabBar
        active={1}
        items={[
          { label: 'Home', icon: 'house', on: [go('en-23-trainee-home', 'fade')] },
          { label: 'Discover', icon: 'compass', on: [] },
          { label: 'Programs', icon: 'route', on: [go('en-63b-programs', 'fade')] },
          { label: 'Account', icon: 'user', on: [go('en-63a-account', 'fade')] },
        ]}
      />
    </Screen>
  );
}
