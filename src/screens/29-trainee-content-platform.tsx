/** 29-Trainee-Content-Platform — Figma 166:2586 */
import { Art, Screen, StatusBarSpace, Swap, TabBar, Tap, Value } from '../ui';
import { go, ref, set, when, eq, add, sub, gt, lt } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen29TraineeContentPlatform() {
  return (
    <Screen name="29-trainee-content-platform" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['Introduction']}
        a={[
          [
            when([eq(ref('nav/content-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/content-from'), 'camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/content-from'), 'noura'), [go('69a-themes-dependenthome-noura', 'back')]], [true, []]),
            when([eq(ref('nav/content-from'), 'fahad'), [go('69b-themes-dependenthome-fahad', 'back')]], [true, []]),
            when([eq(ref('nav/content-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full h-[206px] shrink-0 bg-action-primary rounded-[8px] overflow-hidden">
          <div className="absolute left-[0px] w-[14px] top-[160px] h-[14px] bg-art-light-violet rounded-[2px] opacity-[0.35]" />
          <div className="absolute left-[0px] w-[28px] top-[174px] h-[28px] bg-art-light-violet rounded-[2px] opacity-[0.35]" />
          <div className="absolute left-[26px] w-[14px] top-[160px] h-[14px] bg-art-light-violet rounded-[2px] opacity-[0.35]" />
          <div className="absolute left-[14px] w-[24px] top-[186px] h-[24px] bg-art-light-violet rounded-[2px] opacity-[0.35]" />
          <div className="absolute left-[52px] w-[8px] top-[146px] h-[8px] bg-art-light-violet rounded-[2px] opacity-[0.25]" />
          <div className="absolute right-[47px] w-[6px] top-[166px] h-[6px] bg-art-light-violet rounded-[2px] opacity-[0.6]" />
          <div className="absolute right-[41px] w-[6px] top-[172px] h-[6px] bg-art-light-violet rounded-[2px] opacity-[0.6]" />
          <div className="absolute right-[3px] w-[10px] top-[172px] h-[10px] bg-art-light-violet rounded-[2px] opacity-[0.35]" />
          <div className="absolute right-[11px] w-[12px] top-[186px] h-[12px] bg-art-light-violet rounded-[2px] opacity-[0.35]" />
          <div className="absolute left-[16px] w-[6px] top-[94px] h-[6px] bg-art-light-mint rounded-[2px]" />
          <div className="absolute left-[33px] w-[9px] top-[184px] h-[9px] bg-art-light-mint rounded-[2px]" />
          <Art name="logo-horizontal-3" className="absolute right-[32px] top-[9px] text-text-on-action" />
          <p className="absolute left-[33px] right-[20px] top-[72px] h-[34px] text-right text-[20px] font-bold leading-[28px] text-text-on-action">
            <Value of="content/title-ar" />
          </p>
          <p className="absolute left-[33px] right-[20px] top-[102px] h-[34px] text-right text-[20px] font-bold leading-[28px] text-text-on-action">
            <Value of="content/title-en" />
          </p>
          <p className="absolute left-[33px] right-[20px] top-[142px] h-[18px] text-right text-[12px] font-medium leading-[16px] text-text-on-action">
            دليل الطالب لمعسكر تصميم تجربة المستخدم UI\UX
          </p>
        </div>
        <div className="relative w-full shrink-0 flex justify-center items-start overflow-hidden">
          <div className="relative shrink-0 flex gap-[12px] justify-end items-center pt-[6px] pb-[6px] pr-[16px] pl-[8px] bg-text-secondary rounded-[24px] overflow-hidden">
            <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">1 / 15</p>
            <Tap
              className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-sheet/22 rounded-[16px] overflow-hidden"
              on={[
                when(
                  [gt(ref('content/zoom'), 55), [set('content/zoom', sub(ref('content/zoom'), 10))]],
                  [true, [set('proto/scratch', '-')]],
                ),
              ]}
              label="تصغير"
            >
              <Art name="minus" className="relative text-text-on-action" />
            </Tap>
            <div className="relative shrink-0 flex justify-end items-center overflow-hidden">
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">%</p>
              <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">
                <Value of="content/zoom" />
              </p>
            </div>
            <Tap
              className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-sheet/22 rounded-[16px] overflow-hidden"
              on={[
                when(
                  [lt(ref('content/zoom'), 195), [set('content/zoom', add(ref('content/zoom'), 10))]],
                  [true, [set('proto/scratch', '-')]],
                ),
              ]}
              label="تكبير"
            >
              <Art name="plus" className="relative text-text-on-action" />
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
          <Swap
            id={'29-trainee-content-platform/733:19070'}
            set="button"
            init="Type=Primary, State=Disabled, Size=Full"
            bind={{ State: 'content/prev-state' }}
            t={{ label: 'السابق' }}
            className="relative w-[112px] shrink-0 min-h-[48px]"
            on={[set('content/title-ar', 'مقدمة'), set('content/title-en', 'Introduction'), set('content/prev-state', 'Disabled')]}
          >
            <Tap
              className="relative w-[112px] shrink-0 min-h-[48px] flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]"
              on={[set('content/title-ar', 'مقدمة'), set('content/title-en', 'Introduction'), set('content/prev-state', 'Disabled')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">السابق</p>
            </Tap>
          </Swap>
          <Button
            v="primary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['انتقل للدرس التالي']}
            a={[
              [
                set('content/title-ar', 'نظرة عامة على المعسكر'),
                set('content/title-en', 'Bootcamp Overview'),
                set('content/prev-state', 'Default'),
              ],
            ]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end pt-[20px] pb-[12px] pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pb-[12px] pr-[4px] pl-[4px] overflow-hidden">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              معسكر تصميم تجربة المستخدم UX\UI
            </p>
            <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center overflow-hidden">
              <div className="relative flex-1 min-w-0 h-[8px] bg-surface-motif rounded-full overflow-hidden">
                <div className="absolute left-[16.8px] right-[0px] top-[0px] bottom-[0px] bg-action-primary rounded-full" />
              </div>
              <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">94%</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-brand-soft rounded-[10px] overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">Get Started</p>
            <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">100%</p>
            <Art
              name="chevron-down-18"
              className="relative shrink-0 text-text-action"
              style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
            />
          </div>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] overflow-hidden">
            <Art name="check-24" className="relative" />
            <Art name="file-text" className="relative text-text-action" />
            <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-action">1. Introduction</p>
          </div>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] overflow-hidden">
            <Art name="check-24" className="relative" />
            <Art name="file-text" className="relative text-text-secondary" />
            <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              2. (UX_UI) Bootcamp Overview
            </p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[10px] overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">Heuristics Evaluation</p>
            <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">100%</p>
            <Art name="chevron-down-18" className="relative text-text-secondary" />
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[10px] overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              {'Digital Products & UI/UX Design'}
            </p>
            <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">100%</p>
            <Art name="chevron-down-18" className="relative text-text-secondary" />
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[10px] overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">Research</p>
            <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">100%</p>
            <Art name="chevron-down-18" className="relative text-text-secondary" />
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[10px] overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              {'Visual & Interaction Design'}
            </p>
            <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">100%</p>
            <Art name="chevron-down-18" className="relative text-text-secondary" />
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] rounded-[10px] overflow-hidden">
            <p className="flex-1 min-w-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              Unit 3: User Experience Design
            </p>
            <p className="shrink-0 text-left whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">83%</p>
            <Art name="chevron-down-18" className="relative text-text-secondary" />
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={2}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          {
            label: 'اكتشف',
            icon: 'compass',
            on: [when([eq(ref('user/home'), 'guest'), [set('user/home', 'trainee')]], [true, []]), go('10-visitor-activities-all', 'fade')],
          },
          { label: 'مبادراتي', icon: 'route', on: [go('63b2-trainee-journeys-shahad', 'fade')] },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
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
