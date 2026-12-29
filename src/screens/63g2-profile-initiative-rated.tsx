/** 63g2-Profile-Initiative-Rated — Figma 650:30490 */
import { Art, Screen, StatusBarSpace, TabBar, Value } from '../ui';
import { go, ref, when, eq, neq, and } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen63g2ProfileInitiativeRated() {
  return (
    <Screen name="63g2-profile-initiative-rated" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تقييم المبادرة']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'back')]],
              [true, [go('63f-profile-initiatives', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-center pt-[72px] overflow-hidden">
          <div className="relative w-[267px] h-[186.9px] shrink-0 overflow-hidden">
            <Art name="shape-40" className="absolute left-[13.85px] top-[9.56px] text-action-primary opacity-[0.05]" />
            <div className="absolute left-[83.94px] w-[100.36px] top-[53.5px] h-[100.36px]">
              <div className="absolute left-[0px] w-[100.36px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4.45px] outline-solid -outline-offset-[4.45px] outline-tq-accent-default blur-[2.22px] opacity-[0.7]" />
              <Art name="check-65" className="absolute left-[18.48px] top-[17.23px] text-action-primary" />
            </div>
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[16px] overflow-hidden">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">وصلنا تقييمك</p>
            <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-action">
              <Value of="initiative/title" />
            </p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              شكرًا لك، رأيك يساعد الأكاديمية تطوّر المعسكرات القادمة.
            </p>
          </div>
          <Button
            v="primary-default-full"
            className="relative w-full min-h-[48px] shrink-0"
            t={['العودة إلى مبادراتي']}
            a={[
              [
                when(
                  [eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'fade')]],
                  [true, [go('63b-shared-journeys-default', 'fade')]],
                ),
              ],
            ]}
          />
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={3}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09-guest-home', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          { label: 'اكتشف', icon: 'compass', on: [go('10-visitor-activities-all', 'fade')] },
          {
            label: 'مبادراتي',
            icon: 'route',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09d-guest-journeys', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'fade')]], [true, []]),
              when(
                [and(neq(ref('user/home'), 'guest'), neq(ref('user/home'), 'trainee')), [go('63b-shared-journeys-default', 'fade')]],
                [true, []],
              ),
            ],
          },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09e-guest-profile', 'fade')]], [true, []]),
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
