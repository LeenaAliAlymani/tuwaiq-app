/** 13b-Visitor-ActivityDetails-Closed — Figma 164:1462 */
import { Art, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { CoverAi, CoverData, Favorite, SectionHeader, StatusTag } from '../design-system/components';

export default function Screen13bVisitorActivitydetailsClosed() {
  return (
    <Screen name="13b-visitor-activitydetails-closed" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[go('10-visitor-activities-all', 'back')]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
        <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">تفاصيل اللقاء</p>
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[when([eq(ref('favourite/meet'), 'On'), [set('favourite/meet', 'Off')]], [true, [set('favourite/meet', 'On')]])]}
          label="حفظ في المفضلة"
        >
          <Swap
            id={'13b-visitor-activitydetails-closed/I164:1386;189:9747'}
            set="favorite-heart"
            init="State=Off"
            bind={{ State: 'favourite/meet' }}
            className="relative w-[24px] shrink-0 h-[24px]"
          >
            <div className="relative w-[24px] shrink-0 h-[24px]">
              <Art name="vector-4" className="absolute left-[2px] top-[3.98px] text-text-primary" />
            </div>
          </Swap>
        </Tap>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div
          className="relative w-full h-[168px] shrink-0 rounded-[20px] overflow-hidden"
          style={{ background: `url(${img('cover-meetup')}) center / cover no-repeat` }}
        />
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
            <div className="relative shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
              <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">لقاء</p>
              </div>
              <StatusTag v="neutral" className="relative shrink-0 h-[24px]" t={['مغلق']} />
            </div>
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
              لقاء الابتكار التقني والاستدامة.. نحو جودة حياة أفضل
            </p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">من لقاءات طويق Talk</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="layers-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الكل</p>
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
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">أُقيم</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">الأربعاء 25 نوفمبر</p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="clock-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفترة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">7:00 م – 9:00 م</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="timer" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">ساعتان</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الوصف</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            لقاء مفتوح يناقش كيف يخدم الابتكار التقني الاستدامة ويرفع جودة الحياة، مع أمثلة لمشاريع محلية وأسئلة من الحضور.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">محاور اللقاء</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">دور التقنية في الاستدامة</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                جودة الحياة في المدن الذكية
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">أسئلة ونقاش مفتوح</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <SectionHeader
            v="on"
            className="relative w-full min-h-[44px] shrink-0"
            t={['أنشطة مشابهة متاحة الآن', 'عرض المزيد']}
            a={[[go('10-visitor-activities-all', 'forward')]]}
          />
          <Tap
            className="relative w-full shrink-0 min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'closed'), go('13-visitor-activitydetails-open', 'forward')]}
          >
            <CoverData v="default" className="relative w-full h-[124px] shrink-0" />
            <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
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
              <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">يبدأ الأحد 10 يناير</p>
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
              a={[[set('nav/login-from', 'details-closed'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
            />
          </Tap>
        </div>
        <Tap
          className="relative w-full shrink-0 min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
          on={[set('nav/details-from', 'closed'), go('13-visitor-activitydetails-open', 'forward')]}
        >
          <CoverAi v="default" className="relative w-full h-[124px] shrink-0" />
          <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] overflow-hidden">
            <div className="relative h-[24px] shrink-0 flex justify-end items-center pr-[12px] pl-[12px] bg-type-meet rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">لقاء</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start">
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                  لقاء وكلاء الذكاء الاصطناعي: الجيل التنفيذي الجديد
                </p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">AI Agents</p>
              </div>
            </div>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              يوم واحد، حضوري في الرياض
            </p>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
              <Art name="users-16" className="relative text-icon-default" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: كبار</p>
            </div>
            <div className="relative w-full mt-auto h-[1px] shrink-0 bg-border-default" />
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
              <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                الأربعاء 6 يناير، 7:00 م
              </p>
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
            a={[[set('nav/login-from', 'details-closed'), open('sheet-09f-guest-loginrequired', 'sheet')]]}
          />
        </Tap>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]">
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">التسجيل مغلق</p>
        </div>
      </div>
    </Screen>
  );
}
