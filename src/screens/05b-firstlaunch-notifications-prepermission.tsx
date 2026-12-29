/** 05b-FirstLaunch-Notifications-PrePermission — Figma 386:25622 */
import { Art, Screen, Swap, Tap } from '../ui';
import { go, open, ref, url, when, eq } from '../lib/actions';
import { ArtChat, Button, MAssessmentPill, MButton, MTopBar } from '../design-system/components';

export default function Screen05bFirstlaunchNotificationsPrepermission() {
  return (
    <Screen name="05b-firstlaunch-notifications-prepermission" className="">
      <div className="absolute inset-x-0 inset-y-0 bg-surface-elevated overflow-hidden">
        <div className="absolute inset-x-0 inset-y-0 bg-surface-elevated overflow-hidden">
          <div className="absolute left-[28px] w-[1px] inset-y-0 bg-border-default opacity-[0.55]" />
          <div className="absolute left-[84px] w-[1px] inset-y-0 bg-border-default opacity-[0.55]" />
          <div className="absolute left-[140px] w-[1px] inset-y-0 bg-border-default opacity-[0.55]" />
          <div className="absolute left-[calc(50%-0.5px)] w-[1px] inset-y-0 bg-border-default opacity-[0.55]" />
          <div className="absolute right-[140px] w-[1px] inset-y-0 bg-border-default opacity-[0.55]" />
          <div className="absolute right-[84px] w-[1px] inset-y-0 bg-border-default opacity-[0.55]" />
          <div className="absolute right-[28px] w-[1px] inset-y-0 bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(28px+var(--dt))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(84px+var(--dt))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(140px+var(--dt))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(196px+var(--dt))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(252px+var(--dt))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(308px+var(--dt))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(364px+var(--dt))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(50%-0.5px)] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 top-[calc(476px+var(--dt))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 bottom-[calc(319px+var(--sab))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 bottom-[calc(263px+var(--sab))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 bottom-[calc(207px+var(--sab))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 bottom-[calc(151px+var(--sab))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 bottom-[calc(95px+var(--sab))] h-[1px] bg-border-default opacity-[0.55]" />
          <div className="absolute inset-x-0 bottom-[calc(39px+var(--sab))] h-[1px] bg-border-default opacity-[0.55]" />
        </div>
        <MTopBar
          v="none"
          className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
          a={[[go('05-firstlaunch-interests-selected', 'back')]]}
        />
        <div className="absolute left-[16px] w-[80px] top-[calc(62px+var(--dt))] min-h-[44px] flex justify-end items-center pr-[8px] pl-[8px] overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">أختار لاحقًا</p>
        </div>
        <div className="absolute inset-x-0 top-[calc(114px+var(--dt))] min-h-[644px] flex flex-col gap-[16px] items-start pb-[120px] pr-[22px] pl-[22px] overflow-y-auto overscroll-contain scrollbar-none">
          <div className="relative w-full shrink-0 flex flex-col gap-[6px] items-start overflow-hidden">
            <p className="shrink-0 text-right whitespace-nowrap text-[24px] font-bold leading-[32px] text-text-primary">وش يشدّك؟</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              اختر مجالًا أو أكثر، ونرتّب لك المعسكرات والبرامج على ذوقك.
            </p>
          </div>
          <MAssessmentPill
            v="default"
            className="relative shrink-0"
            t={['اختبر ميولك وحدد مسارك']}
            a={[[url('https://assessment.tuwaiq.edu.sa/')]]}
          />
          <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-end">
            <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21049'}
                set="modern-interest-tile"
                init="State=Selected"
                bind={{ State: 'interest/2' }}
                icons={{ الأيقونة: 'check-12' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-brand-soft rounded-[18px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary">
                  <Art name="shape-7" className="relative w-full shrink-0" />
                  <p className="w-full h-[23px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    الذكاء الاصطناعي
                  </p>
                </div>
              </Swap>
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21048'}
                set="modern-interest-tile"
                init="State=Selected"
                bind={{ State: 'interest/1' }}
                t={{ الاسم: 'علم البيانات' }}
                icons={{ الأيقونة: 'chart' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-brand-soft rounded-[18px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary">
                  <Art name="shape-8" className="relative w-full shrink-0" />
                  <p className="w-full h-[23px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    علم البيانات
                  </p>
                </div>
              </Swap>
            </div>
            <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21052'}
                set="modern-interest-tile"
                init="State=Selected"
                bind={{ State: 'interest/4' }}
                t={{ الاسم: 'الأمن السيبراني' }}
                icons={{ الأيقونة: 'shield' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-brand-soft rounded-[18px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary">
                  <Art name="shape-9" className="relative w-full shrink-0" />
                  <p className="w-full h-[23px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    الأمن السيبراني
                  </p>
                </div>
              </Swap>
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21051'}
                set="modern-interest-tile"
                init="State=Default"
                bind={{ State: 'interest/3' }}
                t={{ الاسم: 'تطوير البرمجيات والتطبيقات' }}
                icons={{ الأيقونة: 'code-22' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div
                  className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                  style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                >
                  <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                    <Art name="code" className="relative" />
                    <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                  </div>
                  <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    تطوير البرمجيات والتطبيقات
                  </p>
                </div>
              </Swap>
            </div>
            <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21055'}
                set="modern-interest-tile"
                init="State=Default"
                bind={{ State: 'interest/6' }}
                t={{ الاسم: 'هندسة البرمجيات' }}
                icons={{ الأيقونة: 'layers-22' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div
                  className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                  style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                >
                  <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                    <Art name="layers" className="relative" />
                    <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                  </div>
                  <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    هندسة البرمجيات
                  </p>
                </div>
              </Swap>
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21054'}
                set="modern-interest-tile"
                init="State=Default"
                bind={{ State: 'interest/5' }}
                t={{ الاسم: 'الحوسبة السحابية' }}
                icons={{ الأيقونة: 'cloud-22' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div
                  className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                  style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                >
                  <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                    <Art name="cloud" className="relative" />
                    <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                  </div>
                  <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    الحوسبة السحابية
                  </p>
                </div>
              </Swap>
            </div>
            <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21058'}
                set="modern-interest-tile"
                init="State=Default"
                bind={{ State: 'interest/8' }}
                t={{ الاسم: 'أنظمة الشبكات' }}
                icons={{ الأيقونة: 'network-22' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div
                  className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                  style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                >
                  <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                    <Art name="network" className="relative" />
                    <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                  </div>
                  <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    أنظمة الشبكات
                  </p>
                </div>
              </Swap>
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21057'}
                set="modern-interest-tile"
                init="State=Default"
                bind={{ State: 'interest/7' }}
                t={{ الاسم: 'هندسة الميكاترونكس' }}
                icons={{ الأيقونة: 'settings-22' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div
                  className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                  style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                >
                  <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                    <Art name="settings" className="relative" />
                    <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                  </div>
                  <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    هندسة الميكاترونكس
                  </p>
                </div>
              </Swap>
            </div>
            <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21061'}
                set="modern-interest-tile"
                init="State=Default"
                bind={{ State: 'interest/10' }}
                t={{ الاسم: 'البرامج التنفيذية' }}
                icons={{ الأيقونة: 'briefcase-22' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div
                  className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                  style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                >
                  <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                    <Art name="briefcase" className="relative" />
                    <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                  </div>
                  <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    البرامج التنفيذية
                  </p>
                </div>
              </Swap>
              <Swap
                id={'05b-firstlaunch-notifications-prepermission/730:21060'}
                set="modern-interest-tile"
                init="State=Default"
                bind={{ State: 'interest/9' }}
                t={{ الاسم: 'المركبات غير المأهولة' }}
                icons={{ الأيقونة: 'send-22' }}
                className="relative flex-1 min-w-0 min-h-[110px]"
              >
                <div
                  className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                  style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                >
                  <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                    <Art name="send" className="relative" />
                    <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                  </div>
                  <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                    المركبات غير المأهولة
                  </p>
                </div>
              </Swap>
            </div>
          </div>
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">ما مستواك؟</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
            <Swap
              id={'05b-firstlaunch-notifications-prepermission/730:21066'}
              set="modern-chip"
              init="State=Selected"
              bind={{ State: 'interest/level-3' }}
              t={{ التسمية: 'مبتدئ' }}
              icons={{ الأيقونة: 'check-16' }}
              className="relative flex-1 min-w-0 min-h-[44px]"
            >
              <div
                className="relative flex-1 min-w-0 min-h-[44px] flex gap-[6px] justify-center items-center pr-[14px] pl-[14px] bg-action-primary rounded-full"
                style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
              >
                <Art name="check-16" className="relative text-text-on-action" />
                <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">مبتدئ</p>
              </div>
            </Swap>
            <Swap
              id={'05b-firstlaunch-notifications-prepermission/730:21065'}
              set="modern-chip"
              init="State=Default"
              bind={{ State: 'interest/level-2' }}
              t={{ التسمية: 'متوسط' }}
              className="relative flex-1 min-w-0 min-h-[44px]"
            >
              <div className="relative flex-1 min-w-0 min-h-[44px] flex gap-[6px] justify-center items-center pr-[14px] pl-[14px] bg-surface-elevated rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
                <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">متوسط</p>
              </div>
            </Swap>
            <Swap
              id={'05b-firstlaunch-notifications-prepermission/730:21064'}
              set="modern-chip"
              init="State=Default"
              bind={{ State: 'interest/level-1' }}
              t={{ التسمية: 'متقدم' }}
              className="relative flex-1 min-w-0 min-h-[44px]"
            >
              <div className="relative flex-1 min-w-0 min-h-[44px] flex gap-[6px] justify-center items-center pr-[14px] pl-[14px] bg-surface-elevated rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
                <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">متقدم</p>
              </div>
            </Swap>
          </div>
          <div className="relative w-full wide-row h-[24px] shrink-0 overflow-hidden" />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[8px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated overflow-hidden"
          style={{ boxShadow: '0px -6px 20px 0px #291a6b14' }}
        >
          <MButton v="primary-2" className="relative w-full min-h-[48px] shrink-0" t={['اعرض اللي يناسبني']} />
        </div>
      </div>
      <div className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.45]" />
      <div
        className="absolute inset-x-0 top-[calc(376.6px+var(--dt))] bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px]"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <ArtChat v="default" className="relative w-full h-[134px] shrink-0" />
          <p className="w-full shrink-0 relative text-center text-[24px] font-bold leading-[32px] text-text-primary">
            نبلغك أول ما يفتح التسجيل؟
          </p>
          <p className="w-full shrink-0 relative text-center text-[14px] font-normal leading-[20px] text-text-secondary">
            نرسل لك تنبيه إذا فُتح معسكر في علم البيانات والذكاء الاصطناعي أو تطوير البرمجيات والتطبيقات، وقبل ما يغلق التسجيل.
          </p>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[10px] pb-[10px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] overflow-hidden">
            <div className="relative w-[24px] shrink-0 h-[24px]">
              <Art name="vector" className="absolute left-[3px] top-[2px] text-text-action" />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                فُتح التسجيل في معسكر تحليل البيانات
              </p>
              <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
                يغلق 7 يناير · حضوري في الرياض
              </p>
            </div>
          </div>
          <Button
            v="primary-default-full"
            className="relative w-full min-h-[48px] shrink-0"
            t={['فعّل الإشعارات']}
            a={[[open('sheet-06-firstlaunch-notifications-systempermission', 'fade')]]}
          />
          <p className="w-full shrink-0 relative text-center text-[14px] font-semibold leading-[20px] text-text-action">مو الحين</p>
          <Tap
            className="absolute inset-x-0 top-[380px] h-[44px] overflow-hidden"
            on={[
              when(
                [eq(ref('nav/interests-from'), 'shared'), [go('44-shared-home-default', 'fade')]],
                [true, [go('09c-visitor-home-personalized', 'fade')]],
              ),
            ]}
            label="مو الحين"
          ></Tap>
        </div>
      </div>
    </Screen>
  );
}
