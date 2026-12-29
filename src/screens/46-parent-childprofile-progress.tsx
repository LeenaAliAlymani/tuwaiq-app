/** 46-Parent-ChildProfile-Progress — Figma 168:3488 */
import { say } from '../app/people';
import { PersonAvatar } from '../ui/PersonAvatar';
import { Art, MountainProgress, Screen, StatusBarSpace, Tap } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { Button, ListRow, SectionHeader } from '../design-system/components';

export default function Screen46ParentChildprofileProgress() {
  return (
    <Screen name="46-parent-childprofile-progress" camp="tuwaiq" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[16px] pr-[12px] pl-[12px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[
              when([eq(ref('nav/child-from'), 'switcher'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
              when([eq(ref('nav/child-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
              when([eq(ref('nav/child-from'), 'journeys'), [go('63b-shared-journeys-default', 'back')]], [true, []]),
              when([eq(ref('nav/child-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
            ]}
            label="رجوع"
          >
            <Art name="chevron-right-24" className="relative text-icon-default" />
          </Tap>
          <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
            <PersonAvatar who="fahad" scale={0.315} x={-5.2} y={-6.75} mouth={1.57} />
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start pr-[8px]">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{say('فهد')}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              برنامج برمجة الألعاب، 14 عامًا
            </p>
          </div>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <MountainProgress
          className="relative w-full h-[214px] shrink-0"
          percent={10}
          title={'بداية الطريق'}
          subtitle={'أول قطعة من الجبل'}
        />
        <div className="relative w-full shrink-0 flex flex-col items-end overflow-hidden">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['مبادراته']} />
          <ListRow
            v="chevron-10"
            className="relative w-full shrink-0"
            t={['برنامج برمجة الألعاب', 'منضم، أنجز 10%']}
            a={[[set('nav/weekly-from', 'fahad'), go('47-parent-weeklysummary-default', 'forward')]]}
          />
          <ListRow
            v="chevron-11"
            className="relative w-full shrink-0"
            t={['تسجيلاته', 'الحالية والسابقة']}
            a={[[set('nav/registrations-from', 'fahad'), go('48a-dependent-registrations-list', 'forward')]]}
          />
        </div>
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['تسجيل في برنامج جديد']}
          a={[[set('user/home', 'parent'), go('10-visitor-activities-all', 'forward')]]}
        />
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
