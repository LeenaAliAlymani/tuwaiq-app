/** 46-Parent-ChildProfile-Progress — Figma 168:3488 */
import { Art, MountainProgress, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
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
            <Swap
              id={'46-parent-childprofile-progress/I168:3353;626:2462'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-hair-male"
              init="الخيار=2"
              bind={{ الخيار: 'avatar2/hair-m' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div
                  className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]"
                  style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
                />
              </div>
            </Swap>
            <Swap
              id={'46-parent-childprofile-progress/I168:3353;675:3676'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-eyes-plain"
              init="الخيار=5"
              bind={{ الخيار: 'avatar2/eyes' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[27.5px] w-[3.31px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                  <div className="absolute left-[20.11px] w-[2.98px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                  <div
                    className="absolute left-[16.38px] w-[17.64px] top-[26.41px] h-[7.2px]"
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'46-parent-childprofile-progress/I168:3353;626:2466'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-mouth"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/mouth' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                  <div
                    className="absolute left-[19.85px] w-[10.71px] top-[32.04px] h-[3.97px]"
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'46-parent-childprofile-progress/I168:3353;626:2468'}
              scale={[160, 160, 0.315, 0.315]}
              set="avatar-accessory"
              init="الخيار=0"
              bind={{ الخيار: 'avatar2/accessory' }}
              className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
            >
              <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
                <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]" />
              </div>
            </Swap>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start pr-[8px]">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">فهد</p>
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
