/** EN-13-Bootcamp-Details — Figma 822:18097 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { CoverAi } from '../design-system/components';

export default function ScreenEn13BootcampDetails() {
  return (
    <Screen name="en-13-bootcamp-details" dir="ltr" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute right-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] items-center pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[go('en-10-discover', 'fade')]}
          label="رجوع"
        >
          <Art
            name="chevron-right-24"
            className="relative shrink-0 text-text-primary"
            style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
          />
        </Tap>
        <p className="flex-1 min-w-0 text-left text-[20px] font-bold leading-[28px] text-text-primary">Bootcamp details</p>
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[when([eq(ref('favourite/camp'), 'On'), [set('favourite/camp', 'Off')]], [true, [set('favourite/camp', 'On')]])]}
          label="حفظ في المفضلة"
        >
          <Swap
            id={'en-13-bootcamp-details/822:18279'}
            set="favorite-heart"
            init="State=Off"
            bind={{ State: 'favourite/camp' }}
            className="relative w-[24px] shrink-0 h-[24px]"
          >
            <div className="relative w-[24px] shrink-0 h-[24px]">
              <Art name="vector-4" className="absolute left-[2px] top-[3.98px] text-text-primary" />
            </div>
          </Swap>
        </Tap>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <CoverAi v="default-2" className="relative w-full h-[168px] shrink-0" />
        <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
            <div className="relative shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
              <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">Bootcamp</p>
              </div>
              <div className="relative shrink-0 h-[24px] flex gap-[4px] items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">Open</p>
              </div>
            </div>
            <p className="w-full shrink-0 text-left text-[20px] font-bold leading-[28px] text-text-primary">AI Engineering Bootcamp</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="layers-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">Audience</p>
                <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">Adults</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="users-2" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">Format</p>
                <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">In person</p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] items-center">
            <div className="relative flex-1 min-w-0 self-stretch flex gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="map-pin" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">Location</p>
                <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">Riyadh, Main Campus</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 self-stretch flex gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="calendar" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">Starts</p>
                <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
                  Sunday, March 14, in 84 days
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="clock-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">Hours</p>
                <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">10 AM – 3 PM</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="timer" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">Duration</p>
                <p className="w-full shrink-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">21 weeks</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Description</p>
          <p className="w-full shrink-0 text-left text-[16px] font-normal leading-[24px] text-text-secondary">
            A hands-on bootcamp where you build, deploy and monitor AI systems, from model development to operation.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Requirements</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
                Bachelor's degree in a technical field
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">Good command of Python</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">Full-time commitment</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">Saudi national</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
                Pass the practical admission test
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">Your own laptop</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Goals</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
                Build generative AI applications
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
                Deploy, run and monitor models
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
                Prepare a documented portfolio
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Training style</p>
          <div className="relative w-full shrink-0 flex gap-[8px] items-start rounded-[12px]">
            <Art name="presentation-20" className="relative text-icon-default" />
            <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
              Practice-based learning with workshops and discussions.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Benefits</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">Complete capstone project</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
                Guidance from technical experts
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-left text-[14px] font-normal leading-[20px] text-text-primary">
                Interactive workshops with specialists
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Job titles</p>
          <div className="relative w-full shrink-0 flex gap-[8px] items-center">
            <div className="relative shrink-0 h-[24px] flex gap-[4px] items-center pr-[10px] pl-[10px] bg-border-default rounded-full">
              <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                Junior AI Engineer
              </p>
            </div>
            <div className="relative shrink-0 h-[24px] flex gap-[4px] items-center pr-[10px] pl-[10px] bg-border-default rounded-full">
              <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">
                Junior MLOps Engineer
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Certificate</p>
          <p className="w-full shrink-0 text-left text-[16px] font-normal leading-[24px] text-text-secondary">
            A Tuwaiq Academy attendance certificate when you finish the bootcamp.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">Have a question?</p>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center pt-[8px] pb-[8px]">
            <Art name="help" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-left text-[16px] font-semibold leading-[24px] text-text-primary">FAQ</p>
              <p className="w-full shrink-0 text-left text-[14px] font-normal leading-[20px] text-text-secondary">
                Admission, attendance and certificates
              </p>
            </div>
            <div className="relative shrink-0 w-[20px] h-[20px]" style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}>
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </div>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]"
          on={[go('en-63b-programs', 'fade')]}
        >
          <p className="shrink-0 text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">Register</p>
        </Tap>
      </div>
    </Screen>
  );
}
