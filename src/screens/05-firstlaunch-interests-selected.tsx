/** 05-FirstLaunch-Interests-Selected — Figma 466:26340 */
import { Art, Screen, Swap, Tap } from '../ui';
import { go, open, set, when, url, ref, eq } from '../lib/actions';
import { MAssessmentPill, MButton, MTopBar } from '../design-system/components';

export default function Screen05FirstlaunchInterestsSelected() {
  return (
    <Screen name="05-firstlaunch-interests-selected" className="bg-surface-elevated">
      <div className="absolute inset-x-0 top-0 h-[852px] bg-surface-elevated overflow-hidden">
        <div className="absolute left-[28px] w-[1px] top-[0px] bottom-[0px] bg-border-default opacity-[0.55]" />
        <div className="absolute left-[84px] w-[1px] top-[0px] bottom-[0px] bg-border-default opacity-[0.55]" />
        <div className="absolute left-[140px] w-[1px] top-[0px] bottom-[0px] bg-border-default opacity-[0.55]" />
        <div className="absolute left-[calc(50%-0.5px)] w-[1px] top-[0px] bottom-[0px] bg-border-default opacity-[0.55]" />
        <div className="absolute right-[140px] w-[1px] top-[0px] bottom-[0px] bg-border-default opacity-[0.55]" />
        <div className="absolute right-[84px] w-[1px] top-[0px] bottom-[0px] bg-border-default opacity-[0.55]" />
        <div className="absolute right-[28px] w-[1px] top-[0px] bottom-[0px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[28px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[84px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[140px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[196px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[252px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[308px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[364px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[420px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[476px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[532px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[588px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[644px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[700px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[756px] h-[1px] bg-border-default opacity-[0.55]" />
        <div className="absolute inset-x-0 top-[812px] h-[1px] bg-border-default opacity-[0.55]" />
      </div>
      <MTopBar
        v="none"
        className="absolute inset-x-0 top-[calc(54px+var(--dt))] min-h-[60px]"
        a={[
          [
            when([eq(ref('nav/interests-from'), 'intro'), [go('01-onboarding-intro', 'back')]], [true, []]),
            when([eq(ref('nav/interests-from'), 'offer'), [go('01b-firstlaunch-onboarding-academyoffer', 'back')]], [true, []]),
            when([eq(ref('nav/interests-from'), 'numbers'), [go('01c-firstlaunch-onboarding-academynumbers', 'back')]], [true, []]),
            when([eq(ref('nav/interests-from'), 'guest'), [go('09-guest-home', 'back')]], [true, []]),
            when([eq(ref('nav/interests-from'), 'shared'), [go('44-shared-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/interests-from'), 'personal'), [go('09c-visitor-home-personalized', 'back')]], [true, []]),
          ],
        ]}
      />
      <Tap
        className="absolute left-[16px] w-[80px] top-[calc(62px+var(--dt))] min-h-[44px] flex justify-end items-center pr-[8px] pl-[8px] overflow-hidden"
        on={[
          when([eq(ref('nav/interests-from'), 'offer'), [go('09-guest-home', 'back')]], [true, []]),
          when([eq(ref('nav/interests-from'), 'intro'), [go('09-guest-home', 'back')]], [true, []]),
          when([eq(ref('nav/interests-from'), 'numbers'), [go('09-guest-home', 'back')]], [true, []]),
          when([eq(ref('nav/interests-from'), 'guest'), [go('09-guest-home', 'back')]], [true, []]),
          when([eq(ref('nav/interests-from'), 'shared'), [go('44-shared-home-default', 'back')]], [true, []]),
          when([eq(ref('nav/interests-from'), 'personal'), [go('09c-visitor-home-personalized', 'back')]], [true, []]),
        ]}
      >
        <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">أختار لاحقًا</p>
      </Tap>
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
              id={'05-firstlaunch-interests-selected/466:26353'}
              set="modern-interest-tile"
              init="State=Selected"
              bind={{ State: 'interest/2' }}
              icons={{ الأيقونة: 'check-12' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/2'), 'Selected'), [set('interest/2', 'Default')]], [true, [set('interest/2', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-brand-soft rounded-[18px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary"
                on={[when([eq(ref('interest/2'), 'Selected'), [set('interest/2', 'Default')]], [true, [set('interest/2', 'Selected')]])]}
              >
                <Art name="shape-7" className="relative w-full shrink-0" />
                <p className="w-full h-[23px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  الذكاء الاصطناعي
                </p>
              </Tap>
            </Swap>
            <Swap
              id={'05-firstlaunch-interests-selected/466:26352'}
              set="modern-interest-tile"
              init="State=Selected"
              bind={{ State: 'interest/1' }}
              t={{ الاسم: 'علم البيانات' }}
              icons={{ الأيقونة: 'chart' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/1'), 'Selected'), [set('interest/1', 'Default')]], [true, [set('interest/1', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-brand-soft rounded-[18px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary"
                on={[when([eq(ref('interest/1'), 'Selected'), [set('interest/1', 'Default')]], [true, [set('interest/1', 'Selected')]])]}
              >
                <Art name="shape-8" className="relative w-full shrink-0" />
                <p className="w-full h-[23px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  علم البيانات
                </p>
              </Tap>
            </Swap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
            <Swap
              id={'05-firstlaunch-interests-selected/466:26356'}
              set="modern-interest-tile"
              init="State=Selected"
              bind={{ State: 'interest/4' }}
              t={{ الاسم: 'الأمن السيبراني' }}
              icons={{ الأيقونة: 'shield' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/4'), 'Selected'), [set('interest/4', 'Default')]], [true, [set('interest/4', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-brand-soft rounded-[18px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary"
                on={[when([eq(ref('interest/4'), 'Selected'), [set('interest/4', 'Default')]], [true, [set('interest/4', 'Selected')]])]}
              >
                <Art name="shape-9" className="relative w-full shrink-0" />
                <p className="w-full h-[23px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  الأمن السيبراني
                </p>
              </Tap>
            </Swap>
            <Swap
              id={'05-firstlaunch-interests-selected/466:26355'}
              set="modern-interest-tile"
              init="State=Default"
              bind={{ State: 'interest/3' }}
              t={{ الاسم: 'تطوير البرمجيات والتطبيقات' }}
              icons={{ الأيقونة: 'code-22' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/3'), 'Selected'), [set('interest/3', 'Default')]], [true, [set('interest/3', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                on={[when([eq(ref('interest/3'), 'Selected'), [set('interest/3', 'Default')]], [true, [set('interest/3', 'Selected')]])]}
              >
                <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                  <Art name="code" className="relative" />
                  <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                </div>
                <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  تطوير البرمجيات والتطبيقات
                </p>
              </Tap>
            </Swap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
            <Swap
              id={'05-firstlaunch-interests-selected/466:26359'}
              set="modern-interest-tile"
              init="State=Default"
              bind={{ State: 'interest/6' }}
              t={{ الاسم: 'هندسة البرمجيات' }}
              icons={{ الأيقونة: 'layers-22' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/6'), 'Selected'), [set('interest/6', 'Default')]], [true, [set('interest/6', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                on={[when([eq(ref('interest/6'), 'Selected'), [set('interest/6', 'Default')]], [true, [set('interest/6', 'Selected')]])]}
              >
                <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                  <Art name="layers" className="relative" />
                  <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                </div>
                <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  هندسة البرمجيات
                </p>
              </Tap>
            </Swap>
            <Swap
              id={'05-firstlaunch-interests-selected/466:26358'}
              set="modern-interest-tile"
              init="State=Default"
              bind={{ State: 'interest/5' }}
              t={{ الاسم: 'الحوسبة السحابية' }}
              icons={{ الأيقونة: 'cloud-22' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/5'), 'Selected'), [set('interest/5', 'Default')]], [true, [set('interest/5', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                on={[when([eq(ref('interest/5'), 'Selected'), [set('interest/5', 'Default')]], [true, [set('interest/5', 'Selected')]])]}
              >
                <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                  <Art name="cloud" className="relative" />
                  <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                </div>
                <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  الحوسبة السحابية
                </p>
              </Tap>
            </Swap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
            <Swap
              id={'05-firstlaunch-interests-selected/466:26362'}
              set="modern-interest-tile"
              init="State=Default"
              bind={{ State: 'interest/8' }}
              t={{ الاسم: 'أنظمة الشبكات' }}
              icons={{ الأيقونة: 'network-22' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/8'), 'Selected'), [set('interest/8', 'Default')]], [true, [set('interest/8', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                on={[when([eq(ref('interest/8'), 'Selected'), [set('interest/8', 'Default')]], [true, [set('interest/8', 'Selected')]])]}
              >
                <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                  <Art name="network" className="relative" />
                  <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                </div>
                <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  أنظمة الشبكات
                </p>
              </Tap>
            </Swap>
            <Swap
              id={'05-firstlaunch-interests-selected/466:26361'}
              set="modern-interest-tile"
              init="State=Default"
              bind={{ State: 'interest/7' }}
              t={{ الاسم: 'هندسة الميكاترونكس' }}
              icons={{ الأيقونة: 'settings-22' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/7'), 'Selected'), [set('interest/7', 'Default')]], [true, [set('interest/7', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                on={[when([eq(ref('interest/7'), 'Selected'), [set('interest/7', 'Default')]], [true, [set('interest/7', 'Selected')]])]}
              >
                <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                  <Art name="settings" className="relative" />
                  <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                </div>
                <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  هندسة الميكاترونكس
                </p>
              </Tap>
            </Swap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-start">
            <Swap
              id={'05-firstlaunch-interests-selected/466:26365'}
              set="modern-interest-tile"
              init="State=Default"
              bind={{ State: 'interest/10' }}
              t={{ الاسم: 'البرامج التنفيذية' }}
              icons={{ الأيقونة: 'briefcase-22' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/10'), 'Selected'), [set('interest/10', 'Default')]], [true, [set('interest/10', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                on={[when([eq(ref('interest/10'), 'Selected'), [set('interest/10', 'Default')]], [true, [set('interest/10', 'Selected')]])]}
              >
                <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                  <Art name="briefcase" className="relative" />
                  <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                </div>
                <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  البرامج التنفيذية
                </p>
              </Tap>
            </Swap>
            <Swap
              id={'05-firstlaunch-interests-selected/466:26364'}
              set="modern-interest-tile"
              init="State=Default"
              bind={{ State: 'interest/9' }}
              t={{ الاسم: 'المركبات غير المأهولة' }}
              icons={{ الأيقونة: 'send-22' }}
              className="relative flex-1 min-w-0 min-h-[110px]"
              on={[when([eq(ref('interest/9'), 'Selected'), [set('interest/9', 'Default')]], [true, [set('interest/9', 'Selected')]])]}
            >
              <Tap
                className="relative flex-1 min-w-0 min-h-[110px] flex flex-col gap-[8px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-elevated rounded-[18px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
                on={[when([eq(ref('interest/9'), 'Selected'), [set('interest/9', 'Default')]], [true, [set('interest/9', 'Selected')]])]}
              >
                <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
                  <Art name="send" className="relative" />
                  <div className="relative w-[20px] shrink-0 h-[20px] flex justify-center items-center rounded-[6px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-border-strong overflow-hidden" />
                </div>
                <p className="w-full h-[24px] shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  المركبات غير المأهولة
                </p>
              </Tap>
            </Swap>
          </div>
        </div>
        <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">ما مستواك؟</p>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start overflow-hidden">
          <Swap
            id={'05-firstlaunch-interests-selected/466:26370'}
            set="modern-chip"
            init="State=Selected"
            bind={{ State: 'interest/level-3' }}
            t={{ التسمية: 'مبتدئ' }}
            className="relative flex-1 min-w-0 min-h-[44px]"
            on={[set('interest/level-1', 'Default'), set('interest/level-2', 'Default'), set('interest/level-3', 'Selected')]}
          >
            <Tap
              className="relative flex-1 min-w-0 min-h-[44px] flex gap-[6px] justify-center items-center pr-[14px] pl-[14px] bg-action-primary rounded-full"
              style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
              on={[set('interest/level-1', 'Default'), set('interest/level-2', 'Default'), set('interest/level-3', 'Selected')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">مبتدئ</p>
            </Tap>
          </Swap>
          <Swap
            id={'05-firstlaunch-interests-selected/466:26369'}
            set="modern-chip"
            init="State=Default"
            bind={{ State: 'interest/level-2' }}
            t={{ التسمية: 'متوسط' }}
            className="relative flex-1 min-w-0 min-h-[44px]"
            on={[set('interest/level-1', 'Default'), set('interest/level-2', 'Selected'), set('interest/level-3', 'Default')]}
          >
            <Tap
              className="relative flex-1 min-w-0 min-h-[44px] flex gap-[6px] justify-center items-center pr-[14px] pl-[14px] bg-surface-elevated rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('interest/level-1', 'Default'), set('interest/level-2', 'Selected'), set('interest/level-3', 'Default')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">متوسط</p>
            </Tap>
          </Swap>
          <Swap
            id={'05-firstlaunch-interests-selected/466:26368'}
            set="modern-chip"
            init="State=Default"
            bind={{ State: 'interest/level-1' }}
            t={{ التسمية: 'متقدم' }}
            className="relative flex-1 min-w-0 min-h-[44px]"
            on={[set('interest/level-1', 'Selected'), set('interest/level-2', 'Default'), set('interest/level-3', 'Default')]}
          >
            <Tap
              className="relative flex-1 min-w-0 min-h-[44px] flex gap-[6px] justify-center items-center pr-[14px] pl-[14px] bg-surface-elevated rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('interest/level-1', 'Selected'), set('interest/level-2', 'Default'), set('interest/level-3', 'Default')]}
            >
              <p className="shrink-0 text-left whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">متقدم</p>
            </Tap>
          </Swap>
        </div>
        <div className="relative w-full wide-row h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div
        className="absolute inset-x-0 bottom-0 bleed-bar flex flex-col gap-[8px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated overflow-hidden"
        style={{ boxShadow: '0px -6px 20px 0px #291a6b14' }}
      >
        <MButton
          v="primary"
          className="relative w-full min-h-[48px] shrink-0"
          t={['اعرض اللي يناسبني']}
          a={[[open('sheet-05b-firstlaunch-notifications-prepermission', 'sheet')]]}
        />
      </div>
    </Screen>
  );
}
