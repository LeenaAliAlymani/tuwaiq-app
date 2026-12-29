/** 44-Shared-Home-Default — Figma 168:3164 */
import { Art, Screen, StatusBarSpace, StreakDots, StreakText, Swap, TabBar, Tap, img } from '../ui';
import { change, go, open, ref, set, when, eq } from '../lib/actions';
import {
  AssistantButton,
  Button,
  CoverAi,
  CoverCyber,
  CoverData,
  CoverWeb,
  Search,
  SectionHeader,
  StatusTag,
} from '../design-system/components';

export default function Screen44SharedHomeDefault() {
  return (
    <Screen name="44-shared-home-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 bleed-bar flex flex-col items-start bg-theme-soft">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[16px] pr-[20px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] bg-surface-motif rounded-full overflow-hidden"
            on={[set('nav/switcher-from', 'parent'), open('sheet-44b-parent-accountswitcher-sheet', 'sheet')]}
            label="شخصية المستخدم"
          >
            <Swap
              id={'44-shared-home-default/I1021:50907;189:10213;626:2462'}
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
              id={'44-shared-home-default/I1021:50907;189:10213;675:3676'}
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
              id={'44-shared-home-default/I1021:50907;189:10213;626:2466'}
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
              id={'44-shared-home-default/I1021:50907;189:10213;626:2468'}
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
          <Tap
            className="relative flex-1 min-w-0 flex flex-col items-start"
            on={[set('nav/switcher-from', 'parent'), open('sheet-44b-parent-accountswitcher-sheet', 'sheet')]}
          >
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">مرحبًا عبدالله</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">الأحد 20 ديسمبر</p>
          </Tap>
          <Swap
            id={'44-shared-home-default/I1021:50907;278:1385'}
            set="bell"
            init="State=New"
            className="relative w-[44px] shrink-0 h-[44px]"
            on={[
              set('nav/notifications-from', 'parent'),
              set('user/home', 'parent'),
              change('bell', 'State=Read'),
              go('61-shared-notifications-default', 'none'),
            ]}
          >
            <Tap
              className="relative w-[44px] shrink-0 h-[44px]"
              on={[
                set('nav/notifications-from', 'parent'),
                set('user/home', 'parent'),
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
            t={['ابحث عن معسكر أو برنامج']}
            a={[[set('nav/search-from', 'parent'), set('user/home', 'parent'), go('10c-shared-search-default', 'fade')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['ابدأ من هنا']} />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
            <div className="absolute left-[54px] w-[22px] top-[82px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[88px] w-[18px] top-[104px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <div className="absolute left-[68px] w-[26px] top-[120px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
            <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">اختر اهتماماتك</p>
            <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
              نرشّح لك الأنشطة حسب مجالك ومستواك.
            </p>
            <Button
              v="inverse-default-full"
              className="relative w-[150px] min-h-[44px] shrink-0"
              t={['ابدأ الآن']}
              a={[[set('nav/interests-from', 'shared'), set('user/home', 'parent'), go('05-firstlaunch-interests-selected', 'fade')]]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['سلسلتك اليومية']} />
          <Tap
            className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-[#6b54e538] overflow-hidden"
            style={{
              background:
                'linear-gradient(-90deg, color-mix(in srgb, var(--streak-wash) 35%, transparent) 0%, var(--streak-wash) 100%), linear-gradient(var(--surface-card), var(--surface-card))',
            }}
            on={[
              set('nav/streak-from', 'visitor'),
              when(
                [eq(ref('streak/today'), 'Pending'), [go('65a-streak-dailyquestion', 'forward')]],
                [true, [go('65d-streak-celebration', 'fade')]],
              ),
            ]}
          >
            <div className="absolute left-[44px] w-[14px] top-[0px] h-[14px] bg-surface-brand-soft opacity-[0.9]" />
            <div className="absolute left-[0px] w-[22px] top-[44px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
            <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
            <div className="absolute left-[0px] w-[22px] top-[0px] h-[22px] bg-surface-brand-soft opacity-[0.9]" />
            <div className="relative w-full shrink-0 flex justify-between items-center">
              <div className="relative shrink-0 flex gap-[5px] justify-end items-center">
                <Art name="streak-flame" className="relative" />
                <div className="relative shrink-0 min-h-[58px] flex flex-col justify-end items-start overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[18px] font-bold leading-[28px] text-text-primary">
                    <StreakText part="title" />
                  </p>
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
                    <StreakText part="hint" />
                  </p>
                </div>
              </div>
              <StreakDots />
            </div>
            <div className="relative w-full h-[1px] shrink-0 bg-[#6b54e526]" />
            <div className="relative w-full shrink-0 flex justify-between items-center overflow-hidden">
              <div className="relative shrink-0 flex flex-col gap-[2px] items-start overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[22px] text-text-action">
                  <StreakText part="question" />
                </p>
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-normal leading-[18px] text-text-secondary">
                  <StreakText part="questionHint" />
                </p>
              </div>
              <div className="relative shrink-0 flex justify-end items-start pt-[8px] pb-[8px] pr-[16px] pl-[16px] bg-action-primary rounded-[10px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[22px] text-text-on-action">
                  <StreakText part="cta" />
                </p>
              </div>
            </div>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['معسكرات وبرامج قد تهمك', 'عرض الكل']}
              a={[[set('user/home', 'parent'), go('10-visitor-activities-all', 'forward')]]}
            />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] items-start pb-[10px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
            <Tap
              className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('nav/details-from', 'home'), set('user/home', 'parent'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverAi v="default" className="relative w-full h-[100px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex justify-between items-center">
                  <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
                  </div>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر هندسة الذكاء الاصطناعي
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    21 أسبوعًا، حضوري في الرياض
                  </p>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
              </div>
            </Tap>
            <Tap
              className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('user/home', 'parent'), set('nav/details-from', 'home'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverCyber v="default" className="relative w-full h-[100px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex justify-between items-center">
                  <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-program rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">برنامج</p>
                  </div>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    برنامج مقدمة في الأمن السيبراني
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    أسبوعان، حضوري في الرياض
                  </p>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
              </div>
            </Tap>
            <Tap
              className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('nav/details-from', 'home'), set('user/home', 'parent'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverWeb v="default" className="relative w-full h-[100px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex justify-between items-center">
                  <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
                  </div>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر استخدام الذكاء الاصطناعي في تطوير تطبيقات الويب
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    14 أسبوعًا، حضوري في الرياض
                  </p>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  يبدأ الأحد 14 فبراير
                </p>
              </div>
            </Tap>
            <Tap
              className="relative w-[353px] shrink-0 min-h-[262px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('nav/details-from', 'home'), set('user/home', 'parent'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverData v="default" className="relative w-full h-[100px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex justify-between items-center">
                  <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
                  </div>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
                <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر التقنيات الحديثة والعوالم الافتراضية
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    7 أسابيع، حضوري في الرياض
                  </p>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 10 يناير</p>
              </div>
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['أهم أحداث الأسبوع', 'عرض الكل']}
              a={[[set('nav/events-from', 'parent'), set('user/home', 'parent'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[14px] items-start pt-[18px] pb-[18px] pr-[18px] pl-[18px] bg-surface-base rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/events-from', 'parent'), set('user/home', 'parent'), go('23e-trainee-featuredofweek', 'forward')]}
            >
              <div className="absolute left-[250px] w-[30px] top-[6px] h-[30px] bg-surface-brand-soft rounded-[4px]" />
              <div className="absolute left-[226px] w-[18px] top-[30px] h-[18px] bg-surface-brand-soft rounded-[4px]" />
              <div className="absolute left-[8px] w-[24px] top-[150px] h-[24px] bg-surface-brand-soft rounded-[4px]" />
              <div className="relative w-full shrink-0 flex justify-between items-end overflow-hidden">
                <div className="relative shrink-0 flex flex-col items-start overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[13px] font-medium leading-[20px] text-text-action">
                    طلاب المعسكرات
                  </p>
                  <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-action">المتميزين</p>
                </div>
                <div className="relative shrink-0 flex justify-end items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-action-primary rounded-[10px] overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">
                    20 - 24 ديسمبر
                  </p>
                </div>
              </div>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start pt-[14px]">
                <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                    المصممة
                  </p>
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                    سارة
                  </p>
                  <div
                    className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-meet rounded-[11px] overflow-hidden"
                    style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
                  >
                    <div
                      className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                      style={{ background: `url(${img('girls-avatars')}) 99.61% 99.85% / 204.08% 207.38% no-repeat` }}
                    />
                  </div>
                </div>
                <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                    المصممة
                  </p>
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                    لمى
                  </p>
                  <div
                    className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-program rounded-[11px] overflow-hidden"
                    style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
                  >
                    <div
                      className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                      style={{ background: `url(${img('girls-avatars')}) 99.61% 0% / 204.08% 207.38% no-repeat` }}
                    />
                  </div>
                </div>
                <div className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">
                    المصممة
                  </p>
                  <p className="shrink-0 relative text-right whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">
                    لينا
                  </p>
                  <div
                    className="absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] bg-type-camp rounded-[11px] overflow-hidden"
                    style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
                  >
                    <div
                      className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                      style={{ background: `url(${img('girls-avatars')}) 0% 99.85% / 204.08% 207.38% no-repeat` }}
                    />
                  </div>
                </div>
              </div>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-surface-brand-strong rounded-[20px] overflow-hidden"
              on={[set('nav/events-from', 'parent'), set('user/home', 'parent'), go('15-shared-keyevents-list', 'forward')]}
            >
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-motif-on-brand rounded-[4px] opacity-[0.8]" />
              <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-motif-on-brand rounded-[6px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">لقاء</p>
              </div>
              <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-text-on-action">
                لقاء خريجي الأمن السيبراني
              </p>
              <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
              <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-on-brand-muted">
                الخميس · 7:00 م · المسرح
              </p>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-teal-soft rounded-[20px] overflow-hidden"
              on={[set('nav/events-from', 'parent'), set('user/home', 'parent'), go('15-shared-keyevents-list', 'forward')]}
            >
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-teal-text">معرض</p>
              </div>
              <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-teal-text">
                معرض مشاريع الخريجين
              </p>
              <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
              <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                الأحد · 4:00 م · بهو المقر الرئيسي
              </p>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-blue-soft rounded-[20px] overflow-hidden"
              on={[set('nav/events-from', 'parent'), set('user/home', 'parent'), go('15-shared-keyevents-list', 'forward')]}
            >
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-blue-text">فعالية</p>
              </div>
              <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-blue-text">
                ورشة مفتوحة: مقدمة في النمذجة
              </p>
              <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
              <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                الثلاثاء · 10:00 ص · القاعة 2
              </p>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-rose-soft rounded-[20px] overflow-hidden"
              on={[set('nav/events-from', 'parent'), set('user/home', 'parent'), go('15-shared-keyevents-list', 'forward')]}
            >
              <div className="absolute left-[22px] w-[22px] top-[22px] h-[22px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[46px] w-[18px] top-[40px] h-[18px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="absolute left-[24px] w-[26px] top-[62px] h-[26px] bg-surface-card rounded-[4px] opacity-[0.8]" />
              <div className="relative shrink-0 flex justify-end items-start pt-[2px] pb-[2px] pr-[10px] pl-[10px] bg-surface-card rounded-[6px] overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[20px] text-theme-rose-text">إعلان</p>
              </div>
              <p className="w-[256px] shrink-0 relative text-right text-[18px] font-bold leading-[28px] text-theme-rose-text">
                تغيّر مكان ورشة اليوم
              </p>
              <div className="relative w-full flex-1 min-h-0 overflow-hidden" />
              <p className="w-[256px] shrink-0 relative text-right text-[14px] font-normal leading-[22px] text-text-secondary">
                انتقلت الورشة إلى القاعة 5 بدلًا من القاعة 3
              </p>
            </Tap>
          </div>
          <Art name="shape-12" className="relative shrink-0" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
          <div className="relative w-full shrink-0 flex flex-col items-end pr-[20px] pl-[20px] overflow-hidden">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['المعارض القادمة', 'عرض الكل']}
              a={[[set('nav/events-from', 'parent'), set('user/home', 'parent'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
            <Tap
              className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[
                set('user/name', 'عبدالله العمري'),
                set('nav/details-from', 'home'),
                set('user/home', 'parent'),
                go('15b-shared-exhibition-details', 'forward'),
              ]}
            >
              <div
                className="relative w-full h-[198px] shrink-0"
                style={{ background: `url(${img('saif-expo')}) center / cover no-repeat` }}
              />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
                  <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['معرض']} />
                  <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['متاح التسجيل']} />
                </div>
                <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">معرض سيف</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  معرض ومسابقة الأمن والابتكار، حضوري في الرياض
                </p>
                <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={['سجّل حضورك']} />
              </div>
            </Tap>
            <Tap
              className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[
                set('user/name', 'عبدالله العمري'),
                set('nav/details-from', 'home'),
                set('user/home', 'parent'),
                go('15b-shared-exhibition-details', 'forward'),
              ]}
            >
              <div className="relative w-full h-[198px] shrink-0 bg-surface-brand-strong" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
                  <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['هاكاثون']} />
                  <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['قريبًا']} />
                </div>
                <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
                  هاكاثون الذكاء الاصطناعي
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  تحدٍّ لمدة 48 ساعة لبناء حلول بالذكاء الاصطناعي
                </p>
                <Button v="primary-default-full-2" className="relative w-full min-h-[48px] shrink-0" t={['ذكّرني عند فتح التسجيل']} />
              </div>
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['تبدأ قريبًا']} />
            <Tap
              className="relative w-full shrink-0 flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
              on={[set('user/home', 'parent'), set('nav/details-from', 'home'), go('13-visitor-activitydetails-open', 'forward')]}
            >
              <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
                <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">لقاء</p>
                </div>
                <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                  <div className="relative flex-1 min-w-0 flex flex-col items-start">
                    <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                      لقاء وكلاء الذكاء الاصطناعي: الجيل التنفيذي الجديد
                    </p>
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">AI Agents</p>
                  </div>
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  يوم واحد، حضوري في الرياض
                </p>
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                  <Art name="users-16" className="relative text-icon-default" />
                  <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
                </div>
                <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
                <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                  <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    الأربعاء 6 يناير، 7:00 م
                  </p>
                  <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                    <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                      متاح التسجيل
                    </p>
                  </div>
                </div>
              </div>
              <Swap
                id={'44-shared-home-default/I1021:51037;258:7216'}
                set="favorite"
                init="State=Off"
                className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
                on={[change('favorite', 'State=On')]}
              >
                <Tap
                  className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
                  on={[change('favorite', 'State=On')]}
                  label="المفضلة"
                >
                  <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
                </Tap>
              </Swap>
            </Tap>
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'parent'), go('70-trainee-assistant-start', 'forward')]]}
      />
      <TabBar
        active={0}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'parent'), go('10-visitor-activities-all', 'none')] },
          { label: 'مبادراتي', icon: 'route', on: [set('user/home', 'parent'), go('63b-shared-journeys-default', 'none')] },
          { label: 'حسابي', icon: 'user', on: [set('user/home', 'parent'), go('63-shared-profile-roleswitcher', 'none')] },
        ]}
      />
    </Screen>
  );
}
