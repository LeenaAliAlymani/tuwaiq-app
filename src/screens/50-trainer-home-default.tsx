/** 50-Trainer-Home-Default — Figma 169:3383 */
import { Art, MountainProgress, Screen, StatusBarSpace, Swap, TabBar, Tap, img } from '../ui';
import { change, go, open, set } from '../lib/actions';
import { AssistantButton, Button, ListRow, Search, SectionHeader, StatusTag } from '../design-system/components';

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
          <Tap
            className="relative flex-1 min-w-0 flex flex-col items-start"
            on={[set('nav/switcher-from', 'trainer'), open('sheet-44b-parent-accountswitcher-sheet', 'sheet')]}
          >
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">مرحبًا أ. عبدالله</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">الأحد 20 ديسمبر</p>
          </Tap>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-action-primary rounded-[14px] overflow-hidden"
            on={[set('nav/qr-from', 'trainer'), set('user/home', 'trainer'), go('24-trainee-barcode-online', 'none')]}
            label="رمز QR"
          >
            <Art name="qr" className="relative text-text-on-action" />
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
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['معسكري']} />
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
          <Search
            v="default"
            className="relative w-full min-h-[48px] shrink-0"
            t={['ابحث برقم الهوية أو الإقامة']}
            a={[[set('nav/trainee-search-from', 'trainer'), set('user/home', 'trainer'), go('52b-trainer-search-empty', 'back')]]}
          />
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
          <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
            <Tap
              className="relative w-[296px] shrink-0 min-h-[200px] flex flex-col gap-[14px] items-start pt-[18px] pb-[18px] pr-[18px] pl-[18px] bg-surface-base rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('23e-trainee-featuredofweek', 'forward')]}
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
              on={[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('15-shared-keyevents-list', 'forward')]}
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
              on={[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('15-shared-keyevents-list', 'forward')]}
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
              on={[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('15-shared-keyevents-list', 'forward')]}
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
              on={[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('15-shared-keyevents-list', 'forward')]}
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
              a={[[set('nav/events-from', 'trainer'), set('user/home', 'trainer'), go('15-shared-keyevents-list', 'forward')]]}
            />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
            <Tap
              className="relative w-[296px] shrink-0 self-stretch flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
              on={[
                set('user/name', 'أ. عبدالله العمري'),
                set('nav/details-from', 'home'),
                set('user/home', 'trainer'),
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
                set('user/name', 'أ. عبدالله العمري'),
                set('nav/details-from', 'home'),
                set('user/home', 'trainer'),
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
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <SectionHeader
              v="on"
              className="relative w-full min-h-[44px] shrink-0"
              t={['آخر الإشعارات', 'عرض الكل']}
              a={[
                [set('nav/notifications-from', 'trainer'), set('user/home', 'trainer'), go('61-shared-notifications-default', 'forward')],
              ]}
            />
            <Tap
              className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
              on={[set('nav/leave-from', 'trainer'), set('user/home', 'trainer'), go('57-trainer-leaverequest-tracking', 'forward')]}
            >
              <Art name="circle-check-24" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">قُبل طلب إجازتك</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  إجازة الخميس 24 ديسمبر
                </p>
              </div>
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
              </div>
            </Tap>
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <ListRow
              v="chevron-8"
              className="relative w-full shrink-0"
              t={['12 تسليمًا جديدًا للمشروع 3', 'منذ ساعتين']}
              a={[[set('nav/grading-from', 'trainer'), set('user/home', 'trainer'), go('54-trainer-grading-inprogress', 'forward')]]}
            />
            <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
            <ListRow
              v="chevron-12"
              className="relative w-full shrink-0"
              t={['سؤال من شهد العتيبي', 'عن المشروع 3، اليوم 9:21 ص']}
              a={[[set('nav/chat-from', 'trainer'), set('user/home', 'trainer'), go('36-trainee-chat-trainer', 'forward')]]}
            />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pr-[20px] pl-[20px]">
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['التواصل']} />
            <ListRow
              v="chevron-12"
              className="relative w-full shrink-0"
              t={['تواصل مع الأكاديمية', 'الدعم الفني وقنوات المعسكر']}
              a={[[set('nav/contact-from', 'trainer'), set('user/home', 'trainer'), go('35-trainee-channels-default', 'forward')]]}
            />
          </div>
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'trainer'), go('70-trainee-assistant-start', 'forward')]]}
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
