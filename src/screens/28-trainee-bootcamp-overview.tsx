/** 28-Trainee-Bootcamp-Overview — Figma 166:2458 */
import { Art, MountainProgress, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { Button, FieldApps, ListRow, SectionHeader, StatusTag, TopBar } from '../design-system/components';

export default function Screen28TraineeBootcampOverview() {
  return (
    <Screen name="28-trainee-bootcamp-overview" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['معسكري']}
        a={[
          [
            when([eq(ref('nav/camp-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/camp-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
            when([eq(ref('nav/camp-from'), 'initiatives'), [go('63f-profile-initiatives', 'back')]], [true, []]),
            when([eq(ref('nav/camp-from'), 'journeys'), [go('63b2-trainee-journeys-shahad', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col items-end bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <FieldApps v="default" className="relative w-full h-[116px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] overflow-hidden">
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
              <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
                معسكر تصميم تجربة المستخدم
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['منضم']} />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                  8 نوفمبر – 31 ديسمبر، الرياض
                </p>
              </div>
            </div>
            <Button
              v="primary-default-full-4"
              className="relative w-full min-h-[48px] shrink-0"
              t={['الانتقال الى المحتوى']}
              a={[[set('nav/content-from', 'camp'), go('29-trainee-content-platform', 'forward')]]}
            />
          </div>
        </div>
        <MountainProgress
          className="relative w-full h-[214px] shrink-0"
          percent={80}
          title={'قرّبت تكمّل'}
          subtitle={'باقي قطعة ويكتمل الجبل'}
          on={[set('nav/progress-from', 'camp'), go('31-trainee-progress-mountain', 'back')]}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <Tap
            className="relative flex-1 min-w-0 min-h-[84px] flex flex-col gap-[4px] justify-center items-center bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[set('nav/attendance-from', 'camp'), go('26-trainee-attendancelog-default', 'forward')]}
          >
            <Art name="attend" className="relative text-text-primary" />
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الحضور</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 min-h-[84px] flex flex-col gap-[4px] justify-center items-center bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[set('nav/assignment-from', 'camp'), go('30-trainee-assignment-submission', 'forward')]}
          >
            <Art name="folder" className="relative text-text-primary" />
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">المشاريع</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 min-h-[84px] flex flex-col gap-[4px] justify-center items-center bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[
              set('toast/title', 'بدأ التحميل'),
              set('toast/body', 'خطاب التدريب ودليل المتدرب في تطبيق الملفات.'),
              open('00c-shared-toastoverlay', 'fade'),
            ]}
          >
            <div className="relative w-[24px] h-[24px] shrink-0">
              <Art name="vector-6" className="absolute left-[4px] top-[2px] text-text-primary" />
            </div>
            <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-primary">الوثائق</p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex justify-start items-center pt-[12px] pb-[12px] bg-art-sky rounded-[16px]">
          <div className="relative flex-1 min-w-0 flex flex-col items-center pr-[8px] pl-[8px] rounded-[12px]">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-action">39</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">يوم فعلي</p>
          </div>
          <div className="relative w-[1px] shrink-0 h-[36px] bg-art-ridge-far" />
          <div className="relative flex-1 min-w-0 flex flex-col items-center pr-[8px] pl-[8px] rounded-[12px]">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-action">29</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حضور</p>
          </div>
          <div className="relative w-[1px] shrink-0 h-[36px] bg-art-ridge-far" />
          <div className="relative flex-1 min-w-0 flex flex-col items-center pr-[8px] pl-[8px] rounded-[12px]">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-action">1</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غياب</p>
          </div>
          <div className="relative w-[1px] shrink-0 h-[36px] bg-art-ridge-far" />
          <div className="relative flex-1 min-w-0 flex flex-col items-center pr-[8px] pl-[8px] rounded-[12px]">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-action">3%</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">النسبة</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-end pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <ListRow
            v="chevron-4"
            className="relative w-full shrink-0"
            t={['الجدول', 'المحاضرات والورش القادمة']}
            a={[[set('nav/events-from', 'trainee-camp'), go('15-shared-keyevents-list', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
            on={[go('28b-trainee-trainer-notes', 'forward')]}
          >
            <Art name="pencil-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الملاحظات</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                ملاحظات المدرب على مشاريعك
              </p>
            </div>
            <div className="relative w-[20px] shrink-0 h-[20px]">
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </Tap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
            on={[go('28c-trainee-bootcamp-details', 'forward')]}
          >
            <Art name="info-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تفاصيل المعسكر</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">المدة والمكان والشروط</p>
            </div>
            <div className="relative w-[20px] shrink-0 h-[20px]">
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </Tap>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow v="none-2" className="relative w-full shrink-0" t={['التقييم', 'يفتح بعد إنجاز 95% من المعسكر']} />
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader
            v="on"
            className="relative w-full min-h-[44px] shrink-0"
            t={['الإعلانات', 'عرض المزيد']}
            a={[[set('nav/notifications-from', 'trainee-camp'), go('61-shared-notifications-default', 'forward')]]}
          />
          <ListRow
            v="chevron-5"
            className="relative w-full shrink-0"
            t={['تغيّر مكان ورشة اليوم', 'منذ ساعتين']}
            a={[[set('nav/notifications-from', 'trainee-camp'), go('61-shared-notifications-default', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-5"
            className="relative w-full shrink-0"
            t={['تذكير بتسليم المشروع 3', 'أمس']}
            a={[[set('nav/assignment-from', 'camp'), go('30-trainee-assignment-submission', 'forward')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['الملفات']} />
          <ListRow
            v="value"
            className="relative w-full shrink-0"
            t={['خطاب التدريب', 'ملف PDF جاهز للتحميل', 'تحميل']}
            a={[
              [
                set('toast/title', 'بدأ التحميل'),
                set('toast/body', 'تلقى الملف في تطبيق الملفات.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="value"
            className="relative w-full shrink-0"
            t={['دليل المتدرب', 'ملف PDF، بحجم 2.4 ميجابايت', 'تحميل']}
            a={[
              [
                set('toast/title', 'بدأ التحميل'),
                set('toast/body', 'تلقى الملف في تطبيق الملفات.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={2}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          {
            label: 'اكتشف',
            icon: 'compass',
            on: [when([eq(ref('user/home'), 'guest'), [set('user/home', 'trainee')]], [true, []]), go('10-visitor-activities-all', 'fade')],
          },
          { label: 'مبادراتي', icon: 'route', on: [go('63b2-trainee-journeys-shahad', 'fade')] },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
            ],
          },
        ]}
      />
    </Screen>
  );
}
