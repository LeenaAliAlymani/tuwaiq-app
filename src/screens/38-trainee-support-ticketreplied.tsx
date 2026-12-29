/** 38-Trainee-Support-TicketReplied — Figma 167:2860 */
import { cx } from '../lib/cx';
import { read, useStore, useVar } from '../lib/store';
import { useField } from '../ui/Form';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { Button, StatusTag, TopBar } from '../design-system/components';

export default function Screen38TraineeSupportTicketreplied() {
  const at = useStore((s) => [1, 2, 3, 4].findIndex((n) => read(`support/type-${n}`, s) === 'Radio on'));
  const kind = ['الحضور والغياب', 'خطاب التدريب', 'مشكلة تقنية', 'شكوى أو اقتراح'][at] ?? 'خطاب التدريب';
  const sample = 'أحتاج خطاب تدريب موجهًا إلى جامعتي يوضح عدد الساعات.';
  const text = useField('37|تفاصيل', sample);
  // مثال النموذج فقط له رد جاهز، وأي طلب ثاني يبدأ قيد المعالجة
  const replied = kind === 'خطاب التدريب' && text === sample;
  const closed = useVar('support/closed') === true;
  return (
    <Screen name="38-trainee-support-ticketreplied" layout="flex flex-col items-start" className="bg-surface-base">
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
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">رقم الطلب SR-3071</p>
            <StatusTag
              v={closed ? 'neutral' : replied ? 'success' : 'warning'}
              className="relative shrink-0 h-[24px]"
              t={[closed ? 'مغلق' : replied ? 'تم الرد' : 'قيد المعالجة']}
            />
          </div>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            {replied ? 'خطاب التدريب، أُرسل الخميس 17 ديسمبر' : `${kind}، أُرسل اليوم`}
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full h-[4px] shrink-0 bg-action-primary rounded-full" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-action">استلمنا الطلب</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full h-[4px] shrink-0 bg-action-primary rounded-full" />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-action">قيد المعالجة</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col gap-[8px] items-start">
            <div className={cx('relative w-full h-[4px] shrink-0  rounded-full', replied ? 'bg-action-primary' : 'bg-surface-motif')} />
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-action">تم الرد</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start">
          <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
            <div className="relative w-[min(264px,100%)] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-action-primary rounded-[16px]">
              <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-on-action">{text}</p>
            </div>
            <p className="w-[min(264px,100%)] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
              {replied ? 'الخميس 10:40 ص' : 'الآن'}
            </p>
          </div>
          {replied && (
            <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end">
              <p className="w-[min(264px,100%)] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
                فريق شؤون المتدربين
              </p>
              <div className="relative w-[min(264px,100%)] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
                <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
                  أصدرنا الخطاب، وتجده مرفقًا وفي صفحة الوثائق.
                </p>
              </div>
              <p className="w-[min(264px,100%)] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
                أمس 8:30 ص
              </p>
            </div>
          )}
        </div>
        {replied ? (
          <>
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
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    ملف بحجم 180 كيلوبايت
                  </p>
                </div>
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">تحميل</p>
              </Tap>
            </div>
            {!closed && (
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">هل حُل طلبك؟</p>
                <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
                  <Button
                    v="primary-default-full"
                    className="relative flex-1 min-w-0 min-h-[48px]"
                    t={['نعم، إغلاق الطلب']}
                    a={[
                      [
                        set('support/closed', true),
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
            )}
          </>
        ) : (
          <p className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            الفريق يراجع طلبك، ويوصلك إشعار بالرد هنا وفي الإشعارات.
          </p>
        )}
      </div>
    </Screen>
  );
}
