/** 13-Visitor-ActivityDetails-Open — Figma 164:1373 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { go, open, set, when, ref, eq, and, not } from '../lib/actions';
import { Button, CoverAi, ListRow, StatusTag } from '../design-system/components';

export default function Screen13VisitorActivitydetailsOpen() {
  return (
    <Screen name="13-visitor-activitydetails-open" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[
            when([eq(ref('nav/details-from'), 'bootcamp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'events'), [go('15-shared-keyevents-list', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'activities'), [go('10-visitor-activities-all', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'favorites'), [go('14-visitor-favorites-default', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'search'), [go('10d-shared-search-results', 'back')]], [true, []]),
            when([and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'guest')), [go('09-guest-home', 'back')]], [true, []]),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'trainee')), [go('23-trainee-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'parent')), [go('44-shared-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'trainer')), [go('50-trainer-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'graduate')), [go('39-graduate-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'exec')), [go('59-executive-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'applicant')), [go('20b-applicant-home-status', 'back')]],
              [true, []],
            ),
            when(
              [
                and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'dependent')),
                [go('49-dependent-home-under18-assumption', 'back')],
              ],
              [true, []],
            ),
            when([eq(ref('nav/details-from'), 'personal'), [go('09c-visitor-home-personalized', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'closed'), [go('13b-visitor-activitydetails-closed', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'excluded'), [go('22-applicant-status-autoexcluded', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'no-results'), [go('12-visitor-activities-noresults', 'back')]], [true, []]),
          ]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
        <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">تفاصيل المعسكر</p>
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[when([eq(ref('favourite/camp'), 'On'), [set('favourite/camp', 'Off')]], [true, [set('favourite/camp', 'On')]])]}
          label="حفظ في المفضلة"
        >
          <Swap
            id={'13-visitor-activitydetails-open/I164:1199;189:9747'}
            set="favorite-heart"
            init="State=Off"
            bind={{ State: 'favourite/camp' }}
            className="relative w-[24px] shrink-0 h-[24px]"
          >
            <div className="relative w-[24px] shrink-0 h-[24px]">
              <Art name="vector-4" className="absolute left-[2px] top-[3.98px] text-text-primary" />
            </div>
          </Swap>
        </Tap>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <CoverAi v="default-2" className="relative w-full h-[168px] shrink-0" />
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
            <div className="relative shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
              <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
              </div>
              <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['متاح التسجيل']} />
            </div>
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
              معسكر هندسة الذكاء الاصطناعي
            </p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">AI Engineering Bootcamp</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="layers-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">كبار</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="users-2" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">نمط الحضور</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">حضوري</p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 self-stretch flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="map-pin" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المنطقة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  الرياض، المقر الرئيسي
                </p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 self-stretch flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="calendar" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">يبدأ</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  الأحد 14 مارس، بعد 84 يومًا
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="clock-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفترة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">10:00 ص – 3:00 م</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="timer" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">21 أسبوعًا</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الوصف</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            معسكر عملي تبني فيه أنظمة ذكاء اصطناعي وتنشرها وتراقبها، من تطوير النموذج إلى تشغيله.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الشروط</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">بكالوريوس في تخصص تقني</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">إتقان Python بمستوى جيد</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                التفرغ الكامل طوال المعسكر
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">سعودي الجنسية</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                اجتياز اختبار القبول العملي
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">حاسب محمول شخصي</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأهداف</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                بناء تطبيقات الذكاء الاصطناعي التوليدي
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                نشر النماذج وتشغيلها ومراقبتها
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">تجهيز ملف مشاريع موثّق</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">طبيعة التدريب</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start rounded-[12px]">
            <Art name="presentation-20" className="relative text-icon-default" />
            <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
              تعلم قائم على التطبيق العملي، مع ورش عمل وحلقات نقاش.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المميزات</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">مشروع تخرج متكامل</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">توجيه من خبراء تقنيين</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">ورش تفاعلية مع مختصين</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المسميات الوظيفية</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <StatusTag v="neutral" className="relative shrink-0 h-[24px]" t={['Junior AI Engineer']} />
            <StatusTag v="neutral" className="relative shrink-0 h-[24px]" t={['Junior MLOps Engineer']} />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الشهادة</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            شهادة حضور من أكاديمية طويق عند إنهاء المعسكر.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">هل لديك سؤال؟</p>
          <ListRow
            v="chevron-2"
            className="relative w-full shrink-0"
            t={['الأسئلة الشائعة', 'القبول والحضور والشهادات']}
            a={[[set('nav/faq-from', 'details'), go('64b-shared-faq', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['ابدأ التسجيل']}
          a={[
            [
              set('nav/form-from', 'details'),
              when(
                [eq(ref('user/home'), 'parent'), [go('48-parent-registerchild-default', 'forward')]],
                [
                  and(eq(ref('user/home'), 'guest'), not(ref('user/signed'))),
                  [set('nav/login-from', 'details'), open('sheet-09f-guest-loginrequired', 'sheet')],
                ],
                [eq(ref('user/home'), 'guest'), [go('16-applicant-profile-incomplete', 'forward')]],
                [true, [go('18-applicant-review-default', 'forward')]],
              ),
            ],
          ]}
        />
      </div>
    </Screen>
  );
}
