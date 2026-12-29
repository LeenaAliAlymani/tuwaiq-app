/** 63i-Profile-Updates — Figma 650:30867 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { change, go, ref, set, when, eq } from '../lib/actions';
import { Notification, TopBar } from '../design-system/components';

export default function Screen63iProfileUpdates() {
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
        <div className="relative w-[373px] wide-row shrink-0 flex gap-[8px] items-center overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
          <Swap
            id={'63i-profile-updates/650:30877'}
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
            id={'63i-profile-updates/650:30876'}
            set="filter-chip"
            init="State=Default"
            t={{ label: 'معسكري' }}
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Selected')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">معسكري</p>
            </Tap>
          </Swap>
          <Swap
            id={'63i-profile-updates/650:30875'}
            set="filter-chip"
            init="State=Default"
            t={{ label: 'تسجيلاتي' }}
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Selected')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">تسجيلاتي</p>
            </Tap>
          </Swap>
          <Swap
            id={'63i-profile-updates/650:30874'}
            set="filter-chip"
            init="State=Default"
            t={{ label: 'الأنشطة' }}
            className="relative shrink-0 min-h-[44px]"
            on={[change('filter-chip', 'State=Selected')]}
          >
            <Tap
              className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">الأنشطة</p>
            </Tap>
          </Swap>
        </div>
        <div className="relative w-full shrink-0 card-grid flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">اليوم</p>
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
                  <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">أصبحت مرشّحًا</p>
                  <div className="relative w-[8px] shrink-0 h-[8px] bg-status-alert rounded-full" />
                </div>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  معسكر هندسة الذكاء الاصطناعي. اختبار القبول الأحد 10 يناير.
                </p>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">منذ 4 ساعات</p>
              </div>
            </Tap>
          </Swap>
        </div>
        <div className="relative w-full shrink-0 card-grid flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">أمس</p>
          <Notification
            v="read"
            className="relative w-full shrink-0 card-cell"
            t={['يبدأ قريبًا نشاط حفظته', 'معسكر التقنيات الحديثة يبدأ الأحد 10 يناير.', '6:00 م']}
          />
          <Notification
            v="read-2"
            className="relative w-full shrink-0 card-cell"
            t={['رد جديد على طلب الدعم SR-3071', 'أصدرنا خطاب التدريب.', '8:30 ص']}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأسبوع الماضي</p>
          <Notification
            v="read-3"
            className="relative w-full shrink-0"
            t={['سُجّل عليك غياب', 'الاثنين 14 ديسمبر. يمكنك رفع عذر.', '14 ديسمبر']}
          />
        </div>
        <div className="relative w-full wide-row h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
