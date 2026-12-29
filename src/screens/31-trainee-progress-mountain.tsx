/** 31-Trainee-Progress-Mountain — Figma 167:2329 */
import { Art, MountainProgress, Screen, TabBar } from '../ui';
import { go, ref, set, when, eq } from '../lib/actions';
import { TopBar } from '../design-system/components';

export default function Screen31TraineeProgressMountain() {
  return (
    <Screen name="31-trainee-progress-mountain" size="wide" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-51px] bottom-[calc(116px+var(--sab))] text-art-sky" />
      <Art name="pixel-wave" className="absolute left-[-40px] top-[calc(36px+var(--dt))] text-art-sky" />
      <TopBar
        v="none"
        className="absolute inset-x-0 top-[calc(59px+var(--dt))] min-h-[56px]"
        t={['التقدم']}
        a={[
          [
            when([eq(ref('nav/progress-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/progress-from'), 'camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/progress-from'), 'child'), [go('46b-parent-childprofile-noura', 'back')]], [true, []]),
            when([eq(ref('nav/progress-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="absolute inset-x-0 top-[calc(115px+var(--dt))] bottom-0 flex flex-col gap-[20px] items-end pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <MountainProgress
          className="relative w-full h-[214px] shrink-0"
          percent={80}
          title={'قرّبت تكمّل'}
          subtitle={'باقي قطعة ويكتمل الجبل'}
        />
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">محطات المعسكر</p>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[8px] pb-[8px] overflow-hidden">
            <Art name="check-40" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأساسيات والبحث</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">مكتمل</p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[8px] pb-[8px] overflow-hidden">
            <Art name="check-40" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">هيكلة التجربة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">مكتمل</p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[8px] pb-[8px] overflow-hidden">
            <Art name="check-40" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                تصميم الواجهات والنموذج
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">مكتمل</p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[8px] pb-[8px] overflow-hidden">
            <Art name="route-40" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                الاختبار والعرض النهائي
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-action">أنت هنا الآن</p>
            </div>
          </div>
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
