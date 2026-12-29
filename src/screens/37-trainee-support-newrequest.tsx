/** 37-Trainee-Support-NewRequest — Figma 167:2790 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { Button, Selector, TopBar } from '../design-system/components';

export default function Screen37TraineeSupportNewrequest() {
  return (
    <Screen name="37-trainee-support-newrequest" minHeight={757} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['طلب دعم']}
        a={[
          [
            when([eq(ref('nav/support-from'), 'excluded'), [go('22-applicant-status-autoexcluded', 'back')]], [true, []]),
            when([eq(ref('nav/support-from'), 'contact'), [go('35-trainee-channels-default', 'back')]], [true, []]),
            when([eq(ref('nav/support-from'), 'settings'), [go('64-shared-settings-default', 'back')]], [true, []]),
            when([eq(ref('nav/support-from'), 'faq'), [go('64b-shared-faq', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">كيف نساعدك؟</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            اختر النوع ليصل طلبك إلى الفريق المختص.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <Swap
            id={'37-trainee-support-newrequest/167:2725'}
            set="list-row"
            init="Trailing=Radio off"
            bind={{ Trailing: 'support/type-1' }}
            t={{ title: 'الحضور والغياب', sub: 'تعديل سجل أو مشكلة في رمز QR' }}
            className="relative w-full shrink-0"
            on={[
              set('support/type-1', 'Radio on'),
              set('support/type-2', 'Radio off'),
              set('support/type-3', 'Radio off'),
              set('support/type-4', 'Radio off'),
            ]}
          >
            <Tap
              className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
              on={[
                set('support/type-1', 'Radio on'),
                set('support/type-2', 'Radio off'),
                set('support/type-3', 'Radio off'),
                set('support/type-4', 'Radio off'),
              ]}
            >
              <Art name="attend-24" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الحضور والغياب</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  تعديل سجل أو مشكلة في رمز QR
                </p>
              </div>
              <Selector v="radio-off" className="relative w-[24px] shrink-0 h-[24px]" />
            </Tap>
          </Swap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Swap
            id={'37-trainee-support-newrequest/167:2738'}
            set="list-row"
            init="Trailing=Radio on"
            bind={{ Trailing: 'support/type-2' }}
            t={{ title: 'خطاب التدريب', sub: 'إصدار أو استثناء' }}
            className="relative w-full shrink-0"
            on={[
              set('support/type-1', 'Radio off'),
              set('support/type-2', 'Radio on'),
              set('support/type-3', 'Radio off'),
              set('support/type-4', 'Radio off'),
            ]}
          >
            <Tap
              className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
              on={[
                set('support/type-1', 'Radio off'),
                set('support/type-2', 'Radio on'),
                set('support/type-3', 'Radio off'),
                set('support/type-4', 'Radio off'),
              ]}
            >
              <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
                <div className="relative w-[24px] shrink-0 h-[24px]">
                  <Art name="vector-7" className="absolute left-[4px] top-[2px] text-icon-default" />
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">خطاب التدريب</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">إصدار أو استثناء</p>
              </div>
              <Selector v="radio-on" className="relative w-[24px] shrink-0 h-[24px]" />
            </Tap>
          </Swap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Swap
            id={'37-trainee-support-newrequest/167:2753'}
            set="list-row"
            init="Trailing=Radio off"
            bind={{ Trailing: 'support/type-3' }}
            t={{ title: 'مشكلة تقنية', sub: 'في التطبيق أو المحتوى' }}
            className="relative w-full shrink-0"
            on={[
              set('support/type-1', 'Radio off'),
              set('support/type-2', 'Radio off'),
              set('support/type-3', 'Radio on'),
              set('support/type-4', 'Radio off'),
            ]}
          >
            <Tap
              className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
              on={[
                set('support/type-1', 'Radio off'),
                set('support/type-2', 'Radio off'),
                set('support/type-3', 'Radio on'),
                set('support/type-4', 'Radio off'),
              ]}
            >
              <Art name="settings-24" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">مشكلة تقنية</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  في التطبيق أو المحتوى
                </p>
              </div>
              <Selector v="radio-off" className="relative w-[24px] shrink-0 h-[24px]" />
            </Tap>
          </Swap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Swap
            id={'37-trainee-support-newrequest/167:2764'}
            set="list-row"
            init="Trailing=Radio off"
            bind={{ Trailing: 'support/type-4' }}
            t={{ title: 'شكوى أو اقتراح', sub: 'نقرأ كل رسالة' }}
            className="relative w-full shrink-0"
            on={[
              set('support/type-1', 'Radio off'),
              set('support/type-2', 'Radio off'),
              set('support/type-3', 'Radio off'),
              set('support/type-4', 'Radio on'),
            ]}
          >
            <Tap
              className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
              on={[
                set('support/type-1', 'Radio off'),
                set('support/type-2', 'Radio off'),
                set('support/type-3', 'Radio off'),
                set('support/type-4', 'Radio on'),
              ]}
            >
              <Art name="message-24" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">شكوى أو اقتراح</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">نقرأ كل رسالة</p>
              </div>
              <Selector v="radio-off" className="relative w-[24px] shrink-0 h-[24px]" />
            </Tap>
          </Swap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تفاصيل الطلب</p>
          <div className="relative w-full min-h-[120px] shrink-0 flex flex-col items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              أحتاج خطاب تدريب موجهًا إلى جامعتي يوضح عدد الساعات.
            </p>
          </div>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">54 من 500 حرف</p>
        </div>
        <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] justify-start items-center">
          <Art name="clip-20" className="relative text-icon-default" />
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
            إرفاق ملف (اختياري)
          </p>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إرسال الطلب']}
          a={[[go('38-trainee-support-ticketreplied', 'forward')]]}
        />
      </div>
    </Screen>
  );
}
