/** 50-Trainer-Home-Default — Figma 169:3383 */
import { Art, MountainProgress, Screen, StatusBarSpace, Swap, TabBar, Tap, img } from '../ui';
import { go, open, set, change } from '../lib/actions';
import { AssistantButton, Button, Search, SectionHeader } from '../design-system/components';
import { ExpoRail } from '../ui/ExpoRail';
import { EventsRail } from '../ui/WeekEvents';
import { HeaderChevron } from '../ui/HeaderChevron';

export default function Screen50TrainerHomeDefault() {
  return (
    <Screen name="50-trainer-home-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-51px] bottom-[calc(116px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-40px] top-[calc(36px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 bleed-bar flex flex-col items-start bg-theme-soft">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[16px] pr-[20px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] bg-surface-motif rounded-full overflow-hidden"
            on={[set('nav/switcher-from', 'trainer'), open('sheet-44b-parent-accountswitcher-sheet', 'sheet')]}
            label="شخصية المستخدم"
          >
            <Swap
              id={'50-trainer-home-default/I1021:51087;189:10213;626:2462'}
              scale={[160, 160, 0.3465, 0.3465]}
              set="avatar-hair-male"
              init="الخيار=2"
              bind={{ الخيار: 'avatar2/hair-m' }}
              className="absolute left-[-5.72px] w-[55.44px] top-[-7.43px] h-[55.44px]"
            >
              <div className="absolute left-[-5.72px] w-[55.44px] top-[-7.43px] h-[55.44px]">
                <div
                  className="absolute left-[0px] w-[55.44px] top-[0px] bottom-[0px]"
                  style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
                />
              </div>
            </Swap>
            <Swap
              id={'50-trainer-home-default/I1021:51087;189:10213;675:3676'}
              scale={[160, 160, 0.3465, 0.3465]}
              set="avatar-eyes-plain"
              init="الخيار=5"
              bind={{ الخيار: 'avatar2/eyes' }}
              className="absolute left-[-5.72px] w-[55.44px] top-[-7.43px] h-[55.44px]"
            >
              <div className="absolute left-[-5.72px] w-[55.44px] top-[-7.43px] h-[55.44px]">
                <div className="absolute left-[0px] w-[55.44px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[30.25px] w-[3.64px] top-[33.88px] h-[2.02px] bg-[#ffffff] rounded-full" />
                  <div className="absolute left-[22.12px] w-[3.28px] top-[33.88px] h-[2.02px] bg-[#ffffff] rounded-full" />
                  <div
                    className="absolute left-[18.02px] w-[19.4px] top-[29.05px] h-[7.92px]"
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'50-trainer-home-default/I1021:51087;189:10213;626:2466'}
              scale={[160, 160, 0.3465, 0.3465]}
              set="avatar-mouth"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/mouth' }}
              className="absolute left-[-5.72px] w-[55.44px] top-[-5.69px] h-[55.44px]"
            >
              <div className="absolute left-[-5.72px] w-[55.44px] top-[-5.69px] h-[55.44px]">
                <div className="absolute left-[0px] w-[55.44px] top-[0px] bottom-[0px]">
                  <div
                    className="absolute left-[21.83px] w-[11.78px] top-[35.24px] h-[4.37px]"
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'50-trainer-home-default/I1021:51087;189:10213;626:2468'}
              scale={[160, 160, 0.3465, 0.3465]}
              set="avatar-accessory"
              init="الخيار=0"
              bind={{ الخيار: 'avatar2/accessory' }}
              className="absolute left-[-5.72px] w-[55.44px] top-[-7.43px] h-[55.44px]"
            >
              <div className="absolute left-[-5.72px] w-[55.44px] top-[-7.43px] h-[55.44px]">
                <div className="absolute left-[0px] w-[55.44px] top-[0px] bottom-[0px]" />
              </div>
            </Swap>
          </Tap>
          <HeaderChevron />
          <Tap
            className="relative flex-1 min-w-0 flex flex-col items-start"
            on={[set('nav/switcher-from', 'trainer'), open('sheet-44b-parent-accountswitcher-sheet', 'sheet')]}
          >
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">مرحبًا أ. عبدالله</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">الأحد 20 ديسمبر</p>
          </Tap>
          <Swap
            id={'50-trainer-home-default/I1021:51087;278:1385'}
            set="bell"
            init="State=New"
            className="relative w-[44px] shrink-0 h-[44px]"
            on={[
              set('nav/notifications-from', 'trainer'),
              set('user/home', 'trainer'),
              change('bell', 'State=Read'),
              go('61-shared-notifications-default', 'none'),
            ]}
          >
            <Tap
              className="relative w-[44px] shrink-0 h-[44px]"
              on={[
                set('nav/notifications-from', 'trainer'),
                set('user/home', 'trainer'),
                change('bell', 'State=Read'),
                go('61-shared-notifications-default', 'none'),
              ]}
              label="الإشعارات"
            >
              <div className="absolute left-[10px] w-[24px] top-[10px] h-[24px]">
                <Art name="vector" className="absolute left-[3px] top-[2px] text-text-primary" />
              </div>
              <div className="absolute left-[26px] w-[8px] top-[10px] h-[8px] bg-status-alert rounded-full" />
            </Tap>
          </Swap>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[28px] items-start pt-[16px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <Search
            v="default"
            className="relative w-full min-h-[48px] shrink-0"
            t={['ابحث برقم الهوية أو الإقامة']}
            a={[[set('nav/trainee-search-from', 'trainer'), set('user/home', 'trainer'), go('52b-trainer-search-empty', 'back')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['مبادراتي الحالية']} />
            <Tap
              className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden"
              on={[set('nav/trainer-camp-from', 'trainer'), set('user/home', 'trainer'), go('50b-trainer-bootcamp-default', 'back')]}
            >
              <div className="absolute left-[54px] w-[22px] top-[86px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
              <div className="absolute left-[88px] w-[18px] top-[108px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
              <div className="absolute left-[68px] w-[26px] top-[124px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
              <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">
                معسكر تصميم تجربة المستخدم
              </p>
              <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
                8 نوفمبر – 31 ديسمبر
              </p>
              <Button
                v="inverse-default-full-2"
                className="relative min-h-[48px] shrink-0"
                t={['صفحة المعسكر']}
                a={[[set('nav/trainer-camp-from', 'trainer'), set('user/home', 'trainer'), go('50b-trainer-bootcamp-default', 'back')]]}
              />
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <MountainProgress
            className="relative w-full h-[214px] shrink-0"
            percent={80}
            title={'قرّبت تكمّل'}
            subtitle={'باقي قطعة ويكتمل الجبل'}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[8px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <Art name="users-36" className="relative" />
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">20</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">متدربًا</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[8px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <Art name="clock-36" className="relative" />
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">10</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">بانتظار التقييم</p>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[8px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <Art name="check-36" className="relative" />
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">12</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">سلّموا المشروع</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start overflow-hidden">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">إجراءات سريعة</p>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center overflow-hidden">
              <Tap
                className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center pt-[14px] pb-[12px] pr-[4px] pl-[4px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                on={[
                  set('nav/take-attendance-from', 'trainer'),
                  set('user/home', 'trainer'),
                  go('52-trainer-takeattendance-inprogress', 'forward'),
                ]}
              >
                <Art name="attend" className="relative text-text-action" />
                <p className="w-full shrink-0 text-center whitespace-pre-line text-[14px] font-semibold leading-[20px] text-text-primary">
                  {'تسجيل\nالحضور'}
                </p>
              </Tap>
              <Tap
                className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center pt-[14px] pb-[12px] pr-[4px] pl-[4px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                on={[set('nav/task-from', 'trainer'), set('user/home', 'trainer'), go('53-trainer-createtask-homework', 'forward')]}
              >
                <Art name="plus-24" className="relative text-text-action" />
                <p className="w-full shrink-0 text-center whitespace-pre-line text-[14px] font-semibold leading-[20px] text-text-primary">
                  {'إنشاء\nواجب'}
                </p>
              </Tap>
              <Tap
                className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center pt-[14px] pb-[12px] pr-[4px] pl-[4px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                on={[set('nav/grading-from', 'trainer'), set('user/home', 'trainer'), go('54-trainer-grading-inprogress', 'forward')]}
              >
                <Art name="requests-24" className="relative text-text-action" />
                <p className="w-full shrink-0 text-center whitespace-pre-line text-[14px] font-semibold leading-[20px] text-text-primary">
                  {'متابعة\nالتسليمات'}
                </p>
              </Tap>
              <Tap
                className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-center pt-[14px] pb-[12px] pr-[4px] pl-[4px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                on={[
                  set('nav/timer-from', 'trainer'),
                  set('user/home', 'trainer'),
                  go('56-trainer-sessiontimer-ready-assumption', 'forward'),
                ]}
              >
                <Art name="timer-24" className="relative text-text-action" />
                <p className="w-full shrink-0 text-center whitespace-pre-line text-[14px] font-semibold leading-[20px] text-text-primary">
                  {'مؤقت\nالاستراحة'}
                </p>
              </Tap>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['أهم أحداث الأسبوع', 'عرض الكل']}
              a={[[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <EventsRail
            onFeatured={[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('23e-trainee-featuredofweek', 'forward')]}
            onEvent={[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('15-shared-keyevents-list', 'forward')]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['المعارض القادمة', 'عرض الكل']}
              a={[[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <ExpoRail
            on={[
              set('user/name', 'أ. عبدالله العمري'),
              set('nav/details-from', 'home'),
              set('user/home', 'trainer'),
              go('15b-shared-exhibition-details', 'forward'),
            ]}
          />
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'trainer'), go('70-trainer-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'trainer'), go('10-visitor-activities-all', 'none')] },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'trainer'), go('63b-shared-journeys-default', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'trainer'), go('63-shared-profile-roleswitcher', 'none')] },
        ]}
      />
    </Screen>
  );
}
