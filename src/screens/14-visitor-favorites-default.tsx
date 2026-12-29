/** 14-Visitor-Favorites-Default — Figma 164:1590 */
import { Art, Screen, StatusBarSpace, Swap, TabBar, Tap } from '../ui';
import { change, go, ref, set, when, eq, neq, and } from '../lib/actions';
import { Button, CoverAi, CoverData } from '../design-system/components';

export default function Screen14VisitorFavoritesDefault() {
  return (
    <Screen name="14-visitor-favorites-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center overflow-hidden"
            on={[
              when([eq(ref('nav/favorites-from'), 'applicant'), [go('20b-applicant-home-status', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'trainee'), [go('63a-trainee-profile-star', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
            ]}
            label="رجوع"
          >
            <Art name="chevron-right-24" className="relative text-text-primary" />
          </Tap>
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">المفضلة</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <Tap
            className="relative w-full shrink-0 flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'favorites'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverData v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر التقنيات الحديثة والعوالم الافتراضية
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    Modern Technologies and Virtual Worlds Bootcamp
                  </p>
                </div>
              </div>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                7 أسابيع، حضوري في الرياض
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 10 يناير</p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                    متاح التسجيل
                  </p>
                </div>
              </div>
            </div>
            <Swap
              id={'14-visitor-favorites-default/I164:1511;258:7218'}
              set="favorite"
              init="State=On"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              on={[change('favorite', 'State=Off')]}
            >
              <Tap
                className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
                on={[change('favorite', 'State=Off')]}
                label="المفضلة"
              >
                <Art name="shape-15" className="absolute left-[12px] top-[13.98px] text-status-alert" />
              </Tap>
            </Swap>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <Tap
            className="relative w-full shrink-0 flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'favorites'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
              <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
              </div>
              <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                    معسكر هندسة الذكاء الاصطناعي
                  </p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    AI Engineering Bootcamp
                  </p>
                </div>
              </div>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                21 أسبوعًا، حضوري في الرياض
              </p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <Art name="users-16" className="relative text-icon-default" />
                <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
              </div>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                    متاح التسجيل
                  </p>
                </div>
              </div>
            </div>
            <Swap
              id={'14-visitor-favorites-default/I164:1549;258:7218'}
              set="favorite"
              init="State=On"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              on={[change('favorite', 'State=Off')]}
            >
              <Tap
                className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
                on={[change('favorite', 'State=Off')]}
                label="المفضلة"
              >
                <Art name="shape-15" className="absolute left-[12px] top-[13.98px] text-status-alert" />
              </Tap>
            </Swap>
          </Tap>
        </div>
        <Button
          v="text-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['استكشف أنشطة أخرى']}
          a={[[go('10-visitor-activities-all', 'forward')]]}
        />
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
