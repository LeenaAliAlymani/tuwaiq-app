/** 12-Visitor-Activities-NoResults — Figma 164:1186 */
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, open, ref, set, when, eq, neq, and } from '../lib/actions';
import { ArtNoResults, Button, CoverAi, Favorite, SectionHeader } from '../design-system/components';

export default function Screen12VisitorActivitiesNoresults() {
  return (
    <Screen name="12-visitor-activities-noresults" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">الأنشطة</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <Tap
            className="relative flex-1 min-w-0 min-h-[48px] flex gap-[8px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus overflow-hidden"
            style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
            on={[go('10c-shared-search-default', 'fade')]}
          >
            <Art name="search" className="relative text-icon-default" />
            <p className="flex-1 min-w-0 text-right truncate text-[16px] font-normal leading-[24px] text-text-primary">
              تحليل البيانات البحرية
            </p>
            <Art name="x-20" className="relative text-icon-default" />
          </Tap>
          <Art name="filter-48" className="relative" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">متقدم</p>
            <Art name="x-16" className="relative text-icon-default" />
          </div>
          <div className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">حضوري، جدة</p>
            <Art name="x-16" className="relative text-icon-default" />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex justify-center items-center">
          <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
            <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-center">
              <ArtNoResults v="default" className="relative w-[267px] h-[210px] shrink-0" />
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
                <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">ما لقينا نشاطًا مطابقًا</p>
                <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
                  أزل خيارًا من التصفية، أو فعّل التنبيه ليصلك أي نشاط مشابه.
                </p>
              </div>
            </div>
            <Button
              v="primary-default-full"
              className="relative w-[310px] min-h-[48px] shrink-0"
              t={['إزالة التصفية']}
              a={[[go('10-visitor-activities-all', 'fade')]]}
            />
            <Tap
              className="relative w-[310px] min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] rounded-[12px]"
              on={[
                set('toast/title', 'بنذكّرك'),
                set('toast/body', 'يوصلك إشعار أول ما يفتح التسجيل.'),
                open('00c-shared-toastoverlay', 'fade'),
              ]}
            >
              <div className="relative w-[24px] shrink-0 h-[24px]">
                <Art name="vector-3" className="absolute left-[3px] top-[2px] text-text-action" />
              </div>
              <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">
                نبّهني عند توفره
              </p>
            </Tap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['قريب من بحثك']} />
          <Tap
            className="relative w-full shrink-0 min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'no-results'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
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
              <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 14 مارس</p>
                <div className="relative shrink-0 h-[24px] flex justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full">
                  <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">
                    متاح التسجيل
                  </p>
                </div>
              </div>
            </div>
            <Favorite
              v="off"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              a={[[set('nav/login-from', 'no-results'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
            />
          </Tap>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={1}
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
