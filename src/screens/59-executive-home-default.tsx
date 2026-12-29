/** 59-Executive-Home-Default — Figma 169:4197 */
import { execPrograms } from '../data/catalog';
import { ChipPick, useField } from '../ui/Form';
import { PersonAvatar } from '../ui/PersonAvatar';
import { Art, Screen, StatusBarSpace, Swap, TabBar, Tap, img } from '../ui';
import { go, open, set, change } from '../lib/actions';
import { AssistantButton, CoverAi, SectionHeader, StatusTag } from '../design-system/components';
import { ExpoRail } from '../ui/ExpoRail';
import { EventsRail } from '../ui/WeekEvents';
import { HeaderChevron } from '../ui/HeaderChevron';

export default function Screen59ExecutiveHomeDefault() {
  const mode = useField('59|نمط', 'الكل');
  const programs = execPrograms.filter((p) => mode === 'الكل' || p.mode === mode);
  return (
    <Screen name="59-executive-home-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 bleed-bar flex flex-col items-start bg-theme-soft">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[16px] pr-[20px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] bg-surface-motif rounded-full overflow-hidden"
            on={[set('nav/single-from', 'exec'), set('user/name', 'سلطان'), open('sheet-44d-shared-accountswitcher-single', 'sheet')]}
            label="شخصية المستخدم"
          >
            <PersonAvatar who="sultan" scale={0.3465} x={-5.72} y={-7.43} mouth={1.74} />
          </Tap>
          <HeaderChevron />
          <Tap
            className="relative flex-1 min-w-0 flex flex-col items-start"
            on={[set('nav/single-from', 'exec'), set('user/name', 'سلطان'), open('sheet-44d-shared-accountswitcher-single', 'sheet')]}
          >
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">مرحبًا سلطان</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">الأحد 20 ديسمبر</p>
          </Tap>
          <Swap
            id={'59-executive-home-default/I1021:51232;278:1385'}
            set="bell"
            init="State=New"
            className="relative w-[44px] shrink-0 h-[44px]"
            on={[
              set('nav/notifications-from', 'exec'),
              set('user/home', 'exec'),
              change('bell', 'State=Read'),
              go('61-shared-notifications-default', 'none'),
            ]}
          >
            <Tap
              className="relative w-[44px] shrink-0 h-[44px]"
              on={[
                set('nav/notifications-from', 'exec'),
                set('user/home', 'exec'),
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
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['برامج التنفيذيين']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-surface-brand-strong rounded-[16px] overflow-hidden">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-on-action">طويق التنفيذيين</p>
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-on-brand-muted">
              برامج قصيرة لقادة الجهات وصنّاع القرار.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <ChipPick id="59|نمط" options={['الكل', 'حضوري', 'عن بعد']} initial="الكل" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['أهم أحداث الأسبوع', 'عرض الكل']}
              a={[[set('nav/events-from', 'exec'), set('user/home', 'exec'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <EventsRail
            onFeatured={[set('nav/events-from', 'exec'), set('user/home', 'exec'), go('23e-trainee-featuredofweek', 'forward')]}
            onEvent={[set('nav/events-from', 'exec'), set('user/home', 'exec'), go('15-shared-keyevents-list', 'forward')]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['المعارض القادمة', 'عرض الكل']}
              a={[[set('nav/events-from', 'exec'), set('user/home', 'exec'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <ExpoRail
            on={[
              set('user/name', 'سلطان'),
              set('nav/details-from', 'home'),
              set('user/home', 'exec'),
              go('15b-shared-exhibition-details', 'forward'),
            ]}
          />
        </div>
        {programs.map((p) => (
          <Tap
            key={p.id}
            className="relative w-full shrink-0 flex flex-col gap-[12px] items-start px-[20px]"
            on={[
              set('activity/current', p.id),
              set('nav/details-from', 'home'),
              go(p.id === 'exec-ai' ? '60-executive-programdetails-registration-assumption' : '13-visitor-activitydetails-open', 'forward'),
            ]}
          >
            {p.id === 'exec-ai' ? (
              <CoverAi v="default-2" className="relative w-full h-[120px] shrink-0" />
            ) : (
              <div
                className="relative w-full h-[120px] shrink-0 rounded-[20px]"
                style={{ background: `url(${img(p.photo)}) center / cover no-repeat` }}
              />
            )}
            <div className="w-full flex flex-col gap-[4px]">
              <p className="w-full text-right text-[20px] font-bold leading-[28px] text-text-primary">{p.title}</p>
              <p className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                {p.length}، {p.mode} في الرياض، {p.fee} ريال
              </p>
            </div>
            <div className="w-full flex gap-[8px] items-center">
              <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ {p.date}</p>
              <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['متاح التسجيل']} />
            </div>
          </Tap>
        ))}
        {!programs.length && (
          <p className="w-full px-[20px] text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            ما فيه برامج عن بعد حاليًا. كل البرامج القادمة حضورية في الرياض.
          </p>
        )}
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'exec'), go('70-executive-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'exec'), go('10-visitor-activities-all', 'none')] },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'exec'), go('63b-shared-journeys-default', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'exec'), go('63-shared-profile-roleswitcher', 'none')] },
        ]}
      />
    </Screen>
  );
}
