/** 64-Shared-Settings-Default — Figma 171:4116 */
import { Art, Screen, GuideRow, Show, StatusBarSpace, Tap, Toggle, Value } from '../ui';
import { go, mode, open, ref, set, theme, when, eq } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen64SharedSettingsDefault() {
  return (
    <Screen name="64-shared-settings-default" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['الإعدادات']}
        a={[
          [
            when([eq(ref('nav/settings-from'), 'notifications'), [go('61-shared-notifications-default', 'back')]], [true, []]),
            when([eq(ref('nav/settings-from'), 'updates'), [go('63i-profile-updates', 'back')]], [true, []]),
            when([eq(ref('nav/settings-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
            when([eq(ref('nav/settings-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
            when([eq(ref('nav/settings-from'), 'trainee'), [go('63a-trainee-profile-star', 'back')]], [true, []]),
            when([eq(ref('nav/settings-from'), 'empty'), [go('62-shared-notifications-empty', 'back')]], [true, []]),
            when([eq(ref('nav/settings-from'), 'dep-empty'), [go('63-shared-profile-dependents-empty', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-secondary">العرض</p>
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
            on={[go('64d-shared-settings-language', 'fade')]}
          >
            <Art name="globe-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">اللغة</p>
            </div>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">العربية</p>
          </Tap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
            on={[theme()]}
          >
            <Art name="moon" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الوضع الداكن</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                بدّل بين الفاتح والداكن
              </p>
            </div>
            <Toggle id={'64-shared-settings-default/I171:4026;189:9799'} theme className="relative w-[48px] shrink-0 h-[44px]" />
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-secondary">الإشعارات</p>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">حالة التسجيل والمعسكر</p>
            </div>
            <Toggle id={'64-shared-settings-default/I171:4040;189:9792'} initial className="relative w-[48px] shrink-0 h-[44px]" />
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
              <div className="relative w-[24px] shrink-0 h-[24px]">
                <Art name="vector-20" className="absolute left-[2px] top-[2px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                الأنشطة الجديدة في مجالاتي
              </p>
            </div>
            <Toggle id={'64-shared-settings-default/I171:4051;189:9792'} initial className="relative w-[48px] shrink-0 h-[44px]" />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-secondary">الباص</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-end rounded-[16px]">
            <div className="relative w-full wide-row shrink-0 min-h-[56px] flex gap-[12px] justify-end items-center pt-[8px] pb-[8px]">
              <Art name="bus" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">إشعارات الباص</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  ننبهك قبل وصوله بعشر دقائق
                </p>
              </div>
              <Toggle
                id={'64-shared-settings-default/687:18195'}
                initial
                bind="bus-alerts:toggle/state"
                on={[
                  when([eq(ref('bus-alerts:toggle/state'), 'On'), [mode('bus-alerts', '1057:1')]], [true, [mode('bus-alerts', '1057:0')]]),
                ]}
                className="relative w-[48px] shrink-0 h-[44px]"
              />
            </div>
            <Show when="bus-alerts:show/times">
              <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">أوقات إشعارات الباص</p>
                <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start">
                  <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">ابدأ من</p>
                    <Tap
                      className="relative w-[153px] min-h-[48px] shrink-0 flex gap-[8px] justify-end items-center pr-[12px] pl-[12px] bg-surface-base rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                      on={[
                        mode('bus-period', '1054:9'),
                        set('bus/editing', 'from'),
                        set('bus/picked', ref('bus/from')),
                        open('sheet-64c-shared-settings-bustime', 'sheet'),
                      ]}
                    >
                      <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                        <Value of="bus/from" />
                      </p>
                      <Art name="clock-2" className="relative text-icon-default" />
                    </Tap>
                  </div>
                  <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
                    <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">حتى</p>
                    <Tap
                      className="relative w-[154px] min-h-[48px] shrink-0 flex gap-[8px] justify-end items-center pr-[12px] pl-[12px] bg-surface-base rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                      on={[
                        mode('bus-period', '1054:10'),
                        set('bus/editing', 'to'),
                        set('bus/picked', ref('bus/to')),
                        open('sheet-64c-shared-settings-bustime', 'sheet'),
                      ]}
                    >
                      <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                        <Value of="bus/to" />
                      </p>
                      <Art name="clock-2" className="relative text-icon-default" />
                    </Tap>
                  </div>
                </div>
              </div>
            </Show>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-secondary">الأمان</p>
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <Art name="face-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الدخول ببصمة الوجه</p>
            </div>
            <Toggle id={'64-shared-settings-default/I171:4074;189:9792'} initial className="relative w-[48px] shrink-0 h-[44px]" />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-secondary">المساعدة</p>
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
            on={[set('nav/faq-from', 'settings'), go('64b-shared-faq', 'forward')]}
          >
            <Art name="help" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأسئلة الشائعة</p>
            </div>
            <div className="relative w-[20px] shrink-0 h-[20px]">
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </Tap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
            on={[set('nav/support-from', 'settings'), go('37-trainee-support-newrequest', 'forward')]}
          >
            <Art name="message-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الدعم</p>
            </div>
            <div className="relative w-[20px] shrink-0 h-[20px]">
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </Tap>
        </div>
        <Tap
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-text-error"
          on={[open('sheet-64c-shared-logout-confirm', 'sheet')]}
        >
          <Art name="log-out-20" className="relative text-text-error" />
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">تسجيل الخروج</p>
        </Tap>
        <Button
          v="danger-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['حذف الحساب']}
          a={[[open('sheet-64e-shared-deleteaccount-confirm', 'sheet')]]}
        />
        <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-secondary">الإصدار 1.0</p>
        <div className="relative w-full wide-row h-[40px] shrink-0 overflow-hidden" />
        <GuideRow />
      </div>
    </Screen>
  );
}
