/** 63i-Profile-Updates — Figma 650:30867 */
import { EmptyNote, useIsNew } from '../ui/EmptyNote';
import { setField, useVar } from '../lib/store';
import { ChipRail } from '../ui/Chips';
import { useField } from '../ui/Form';
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { change, go, ref, set, when, eq } from '../lib/actions';
import { Notification, TopBar } from '../design-system/components';

export default function Screen63iProfileUpdates() {
  const kind = useField('63i|نوع', 'الكل');
  const isNew = useIsNew();
  const role = String(useVar('user/home'));
  const regs = !['graduate', 'exec'].includes(role);
  const camp = !['applicant', 'graduate', 'exec'].includes(role);
  const show = (k: string) => (kind === 'الكل' || kind === k) && (camp || k !== 'معسكري') && (regs || k !== 'تسجيلاتي');
  return (
    <Screen name="63i-profile-updates" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="icon-2"
        className="relative w-full min-h-[56px] shrink-0"
        t={['التحديثات']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'back')]],
              [true, [go('63-shared-profile-roleswitcher', 'back')]],
            ),
          ],
          [set('nav/settings-from', 'updates'), go('64-shared-settings-default', 'forward')],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        {isNew || role === 'exec' ? (
          <EmptyNote title="لا تحديثات حتى الآن" text="تظهر هنا حالة تسجيلك ومواعيد الأنشطة التي حفظتها." />
        ) : (
          <>
            <ChipRail
              options={['الكل', 'معسكري', 'تسجيلاتي', 'الأنشطة'].filter((o) => (camp || o !== 'معسكري') && (regs || o !== 'تسجيلاتي'))}
              value={kind}
              onPick={(v) => setField('63i|نوع', v)}
            />
            {(show('معسكري') || show('تسجيلاتي')) && (
              <div className="relative w-full shrink-0 card-grid flex flex-col gap-[8px] items-start">
                <p className="wide-row w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">اليوم</p>
                {show('معسكري') && (
                  <Swap
                    id={'63i-profile-updates/650:30880'}
                    set="notification"
                    init="State=Unread"
                    t={{ 'عنوان الإشعار': 'تغيّر مكان ورشة اليوم', 'تفاصيل الإشعار.': 'انتقلت الورشة إلى القاعة 5.' }}
                    className="relative w-full shrink-0"
                    on={[change('notification', 'State=Read')]}
                  >
                    <Tap
                      className="relative w-full shrink-0 card-cell flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                      on={[change('notification', 'State=Read')]}
                    >
                      <Art name="megaphone-40" className="relative" />
                      <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
                        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
                          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                            تغيّر مكان ورشة اليوم
                          </p>
                          <div className="relative w-[8px] shrink-0 h-[8px] bg-status-alert rounded-full" />
                        </div>
                        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                          انتقلت الورشة إلى القاعة 5.
                        </p>
                        <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">منذ ساعتين</p>
                      </div>
                    </Tap>
                  </Swap>
                )}
                {show('تسجيلاتي') && (
                  <Swap
                    id={'63i-profile-updates/650:30881'}
                    set="notification"
                    init="State=Unread"
                    t={{
                      'عنوان الإشعار': 'أصبحت مرشّحًا',
                      'تفاصيل الإشعار.': 'معسكر هندسة الذكاء الاصطناعي. اختبار القبول الأحد 10 يناير.',
                      'منذ ساعتين': 'منذ 4 ساعات',
                    }}
                    icons={{ icon: 'requests-24' }}
                    className="relative w-full shrink-0"
                    on={[change('notification', 'State=Read')]}
                  >
                    <Tap
                      className="relative w-full shrink-0 card-cell flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                      on={[change('notification', 'State=Read')]}
                    >
                      <Art name="requests-40" className="relative" />
                      <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
                        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
                          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                            أصبحت مرشّحًا
                          </p>
                          <div className="relative w-[8px] shrink-0 h-[8px] bg-status-alert rounded-full" />
                        </div>
                        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                          معسكر هندسة الذكاء الاصطناعي. اختبار القبول الأحد 10 يناير.
                        </p>
                        <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">منذ 4 ساعات</p>
                      </div>
                    </Tap>
                  </Swap>
                )}
              </div>
            )}
            {(show('معسكري') || show('الأنشطة')) && (
              <div className="relative w-full shrink-0 card-grid flex flex-col gap-[8px] items-start">
                <p className="wide-row w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">أمس</p>
                {show('الأنشطة') && (
                  <Notification
                    v="read"
                    className="relative w-full shrink-0 card-cell"
                    t={['يبدأ قريبًا نشاط حفظته', 'معسكر التقنيات الحديثة يبدأ الأحد 10 يناير.', '6:00 م']}
                  />
                )}
                {show('معسكري') && (
                  <Notification
                    v="read-2"
                    className="relative w-full shrink-0 card-cell"
                    t={['رد جديد على طلب الدعم SR-3071', 'أصدرنا خطاب التدريب.', '8:30 ص']}
                  />
                )}
              </div>
            )}
            {show('معسكري') && (
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
                <p className="wide-row w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  الأسبوع الماضي
                </p>
                {show('معسكري') && (
                  <Notification
                    v="read-3"
                    className="relative w-full shrink-0"
                    t={['سُجّل عليك غياب', 'الاثنين 14 ديسمبر. يمكنك رفع عذر.', '14 ديسمبر']}
                  />
                )}
              </div>
            )}
          </>
        )}
        <div className="relative w-full wide-row h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
