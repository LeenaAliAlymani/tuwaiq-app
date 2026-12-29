/** 59-Executive-Home-Default — Figma 169:4197 */
import { Art, Screen, StatusBarSpace, Swap, TabBar, Tap, img } from '../ui';
import { go, open, set, change } from '../lib/actions';
import { AssistantButton, CoverAi, SectionHeader, StatusTag } from '../design-system/components';
import { ExpoRail } from '../ui/ExpoRail';
import { EventsRail } from '../ui/WeekEvents';
import { HeaderChevron } from '../ui/HeaderChevron';

export default function Screen59ExecutiveHomeDefault() {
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
            <Swap
              id={'59-executive-home-default/I1021:51232;189:10213;626:2462'}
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
              id={'59-executive-home-default/I1021:51232;189:10213;675:3676'}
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
              id={'59-executive-home-default/I1021:51232;189:10213;626:2466'}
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
              id={'59-executive-home-default/I1021:51232;189:10213;626:2468'}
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
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <Swap
              id={'59-executive-home-default/1021:51243'}
              set="filter-chip"
              init="State=Selected"
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Default')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                on={[change('filter-chip', 'State=Default')]}
              >
                <Art name="check-2" className="relative text-text-on-action" />
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">الكل</p>
              </Tap>
            </Swap>
            <Swap
              id={'59-executive-home-default/1021:51242'}
              set="filter-chip"
              init="State=Default"
              t={{ label: 'حضوري' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">حضوري</p>
              </Tap>
            </Swap>
            <Swap
              id={'59-executive-home-default/1021:51241'}
              set="filter-chip"
              init="State=Default"
              t={{ label: 'عن بعد' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">عن بعد</p>
              </Tap>
            </Swap>
          </div>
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
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start rounded-[16px]">
            <CoverAi v="default-2" className="relative w-full h-[120px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
                الذكاء الاصطناعي للتنفيذيين: من الفكرة إلى التنفيذ
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                4 أيام، حضوري في الرياض، 2,500 ريال
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
              <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 24 يناير</p>
              <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['متاح التسجيل']} />
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start rounded-[16px]">
            <div
              className="relative w-full h-[120px] shrink-0 rounded-[20px] overflow-hidden"
              style={{ background: `url(${img('cover-cyber')}) center / cover no-repeat` }}
            />
            <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
                القيادة الاستراتيجية للأمن السيبراني
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                أسبوعان، حضوري في الرياض، 600 ريال
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
              <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 24 يناير</p>
              <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['متاح التسجيل']} />
            </div>
          </div>
        </div>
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
