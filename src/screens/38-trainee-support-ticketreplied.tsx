/** 38-Trainee-Support-TicketReplied — Figma 167:2860 */
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { Button, StatusTag, TopBar } from '../design-system/components';

export default function Screen38TraineeSupportTicketreplied() {
  return (
    <Screen name="38-trainee-support-ticketreplied" minHeight={616} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-149px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['طلب الدعم']}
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
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">رقم الطلب SR-3071</p>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['تم الرد']} />
          </div>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            خطاب التدريب، أُرسل الخميس 17 ديسمبر
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-[100px] h-[4px] shrink-0 bg-action-primary rounded-full" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-action">استلمنا الطلب</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-[100px] h-[4px] shrink-0 bg-action-primary rounded-full" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-action">قيد المعالجة</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-[100px] h-[4px] shrink-0 bg-action-primary rounded-full" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-action">تم الرد</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start">
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
            <div className="relative w-[264px] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-action-primary rounded-[16px]">
              <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-on-action">
                أحتاج خطاب تدريب موجهًا إلى جامعتي يوضح عدد الساعات.
              </p>
            </div>
            <p className="w-[264px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الخميس 10:40 ص</p>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end">
            <p className="w-[264px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">فريق شؤون المتدربين</p>
            <div className="relative w-[264px] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
                أصدرنا الخطاب، وتجده مرفقًا وفي صفحة الوثائق.
              </p>
            </div>
            <p className="w-[264px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">أمس 8:30 ص</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-art-sky rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
            on={[
              set('toast/title', 'بدأ التحميل'),
              set('toast/body', 'تلقى الملف في تطبيق الملفات.'),
              open('00c-shared-toastoverlay', 'fade'),
            ]}
          >
            <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
              <div className="relative w-[24px] shrink-0 h-[24px]">
                <Art name="vector-7" className="absolute left-[4px] top-[2px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">خطاب التدريب.pdf</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">ملف بحجم 180 كيلوبايت</p>
            </div>
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">تحميل</p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">هل حُل طلبك؟</p>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Button
              v="primary-default-full"
              className="relative flex-1 min-w-0 min-h-[48px]"
              t={['نعم، إغلاق الطلب']}
              a={[
                [
                  set('toast/title', 'أُغلق الطلب'),
                  set('toast/body', 'شكرًا لك، تقدر تفتح طلب جديد وقت ما تحتاج.'),
                  open('00c-shared-toastoverlay', 'fade'),
                ],
              ]}
            />
            <Button
              v="secondary-default-full"
              className="relative flex-1 min-w-0 min-h-[48px]"
              t={['أحتاج متابعة']}
              a={[[set('nav/chat-from', 'ticket'), go('36-trainee-chat-trainer', 'forward')]]}
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
