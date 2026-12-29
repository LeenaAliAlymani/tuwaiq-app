/** 50b-Trainer-Bootcamp-Default — Figma 493:26028 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { Button, StatusTag, TopBar } from '../design-system/components';

export default function Screen50bTrainerBootcampDefault() {
  return (
    <Screen name="50b-trainer-bootcamp-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['معسكري']}
        a={[
          [
            when([eq(ref('nav/trainer-camp-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/trainer-camp-from'), 'journeys'), [go('63b-shared-journeys-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">معسكر تصميم تجربة المستخدم</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['مدرب']} />
            <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              8 نوفمبر – 31 ديسمبر، الرياض
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center overflow-hidden">
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[4px] pb-[4px] overflow-hidden">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">20</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">متدربًا</p>
          </div>
          <div className="relative w-[1px] shrink-0 h-[32px] bg-border-default" />
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[4px] pb-[4px] overflow-hidden">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">10</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">بانتظار التقييم</p>
          </div>
          <div className="relative w-[1px] shrink-0 h-[32px] bg-border-default" />
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[4px] pb-[4px] overflow-hidden">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">12</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">سلّموا المشروع</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('nav/events-from', 'trainer-camp'), go('15-shared-keyevents-list', 'forward')]}
            >
              <Art name="calendar-44" className="relative" />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الجدول</p>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('nav/notifications-from', 'trainer-camp'), go('61-shared-notifications-default', 'forward')]}
            >
              <Art name="megaphone-44" className="relative" />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الإعلانات</p>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('nav/take-attendance-from', 'camp'), go('52-trainer-takeattendance-inprogress', 'back')]}
            >
              <Art name="attend-44" className="relative" />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الحضور</p>
            </Tap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('nav/task-from', 'camp'), go('53c-trainer-createtask-project', 'back')]}
            >
              <Art name="folder-44" className="relative" />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المشاريع</p>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[go('50d-trainer-notes', 'forward')]}
            >
              <Art name="message-3" className="relative" />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الملاحظات</p>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('nav/task-from', 'camp'), go('53-trainer-createtask-homework', 'back')]}
            >
              <Art name="mountain" className="relative" />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المهام</p>
            </Tap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[
                set('toast/title', 'بدأ التحميل'),
                set('toast/body', 'تلقى الملف في تطبيق الملفات.'),
                open('00c-shared-toastoverlay', 'fade'),
              ]}
            >
              <div className="relative w-[44px] h-[44px] shrink-0 flex justify-center items-center bg-art-sky rounded-[12px] overflow-hidden">
                <div className="relative w-[24px] shrink-0 h-[24px]">
                  <Art name="vector-6" className="absolute left-[4px] top-[2px] text-text-action" />
                </div>
              </div>
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الوثائق</p>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('nav/timer-from', 'camp'), go('56-trainer-sessiontimer-ready-assumption', 'back')]}
            >
              <Art name="info-44" className="relative" />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">مؤقت الجلسة</p>
            </Tap>
            <Tap
              className="relative flex-1 min-w-0 min-h-[100px] flex flex-col gap-[8px] justify-center items-center bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
              on={[set('nav/grading-from', 'camp'), go('54-trainer-grading-inprogress', 'back')]}
            >
              <Art name="star-44" className="relative" />
              <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">التقييم</p>
            </Tap>
          </div>
        </div>
        <Button
          v="primary-default-full-4"
          className="relative w-full min-h-[48px] shrink-0"
          t={['الانتقال إلى المحتوى']}
          a={[[go('55-trainer-content-ratings', 'back')]]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={2}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [go('50-trainer-home-default', 'fade')] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'trainer'), go('10-visitor-activities-all', 'fade')] },
          { label: 'مبادراتي', icon: 'route', on: [go('63b-shared-journeys-default', 'fade')] },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when(
                [eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'fade')]],
                [true, [go('63-shared-profile-roleswitcher', 'fade')]],
              ),
            ],
          },
        ]}
      />
    </Screen>
  );
}
