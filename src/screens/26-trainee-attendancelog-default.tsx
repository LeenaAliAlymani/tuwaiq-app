/** 26-Trainee-AttendanceLog-Default — Figma 166:2235 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen26TraineeAttendancelogDefault() {
  return (
    <Screen name="26-trainee-attendancelog-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['سجل الحضور']}
        a={[
          [
            when([eq(ref('nav/attendance-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'noura'), [go('69a-themes-dependenthome-noura', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'fahad'), [go('69b-themes-dependenthome-fahad', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'assistant'), [go('70b-shared-assistant-answer', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'record'), [go('51-trainer-traineerecord-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">29</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حضور</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">1</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غياب</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">3%</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">نسبة الغياب</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end overflow-hidden">
          <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الخميس 17 ديسمبر</p>
              <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                  <Art name="check-16" className="relative text-text-success" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
                </div>
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                  <Art name="check-16" className="relative text-text-success" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأربعاء 16 ديسمبر</p>
              <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                  <Art name="check-16" className="relative text-text-success" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
                </div>
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                  <Art name="check-16" className="relative text-text-success" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الثلاثاء 15 ديسمبر</p>
              <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                  <Art name="check-16" className="relative text-text-success" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
                </div>
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                  <Art name="check-16" className="relative text-text-success" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الاثنين 14 ديسمبر</p>
              <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-error rounded-[10px] overflow-hidden">
                  <Art name="x-2" className="relative text-text-error" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-error">غائب</p>
                </div>
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-error rounded-[10px] overflow-hidden">
                  <Art name="x-2" className="relative text-text-error" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-error">غائب</p>
                </div>
              </div>
            </div>
            <Button
              v="soft-default-compact"
              className="relative w-full min-h-[44px] shrink-0"
              t={['رفع عذر']}
              a={[[go('27-trainee-absenceexcuse-default', 'forward')]]}
            />
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأحد 13 ديسمبر</p>
              <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                  <Art name="check-16" className="relative text-text-success" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
                </div>
                <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-[10px] overflow-hidden">
                  <Art name="check-16" className="relative text-text-success" />
                  <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-success">حاضر</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-center items-center pt-[4px] overflow-hidden">
            <Tap
              className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
              on={[go('26b-trainee-attendancelog-previousweek', 'fade')]}
              label="الأسبوع السابق"
            >
              <Art name="chevron-right-20" className="relative text-text-action" />
            </Tap>
            <p className="flex-1 min-w-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">13 – 17 ديسمبر</p>
            <Art name="chevron-left" className="relative opacity-[0.4]" />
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
