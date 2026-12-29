/** 22-Applicant-Status-AutoExcluded — Figma 165:1991 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { change, go, open, set } from '../lib/actions';
import { Button, CoverAi, SectionHeader, StatusTag, TopBar } from '../design-system/components';

export default function Screen22ApplicantStatusAutoexcluded() {
  return (
    <Screen name="22-applicant-status-autoexcluded" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['حالة التسجيل']}
        a={[[go('20b-applicant-home-status', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Art name="chart-48" className="relative text-icon-default" />
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              معسكر هندسة الذكاء الاصطناعي
            </p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              يبدأ الأحد 14 مارس، الرياض
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <StatusTag v="neutral" className="relative h-[24px] shrink-0" t={['مستبعد تلقائيًا']} />
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
            اكتملت المقاعد قبل مراجعة تسجيلك
          </p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            الاستبعاد بسبب اكتمال العدد، وليس تقييمًا لك. بياناتك محفوظة لتسجيلك القادم.
          </p>
          <Button
            v="primary-default-full-3"
            className="relative w-full min-h-[48px] shrink-0"
            t={['ذكّرني بالدفعة القادمة']}
            a={[
              [
                set('toast/title', 'بنذكّرك'),
                set('toast/body', 'يوصلك إشعار أول ما يفتح التسجيل.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <SectionHeader
            v="on"
            className="relative w-full min-h-[44px] shrink-0"
            t={['أنشطة مشابهة متاحة الآن', 'عرض المزيد']}
            a={[[set('user/home', 'applicant'), go('10-visitor-activities-all', 'forward')]]}
          />
          <Tap
            className="relative w-full shrink-0 min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
            on={[set('nav/details-from', 'excluded'), go('13-visitor-activitydetails-open', 'forward')]}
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
            <Swap
              id={'22-applicant-status-autoexcluded/I165:1962;258:7216'}
              set="favorite"
              init="State=Off"
              className="absolute left-[12px] w-[44px] top-[12px] h-[44px]"
              on={[change('favorite', 'State=On')]}
            >
              <Tap
                className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
                on={[change('favorite', 'State=On')]}
                label="المفضلة"
              >
                <Art name="shape-13" className="absolute left-[12px] top-[13.98px]" />
              </Tap>
            </Swap>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex justify-start items-center">
          <Button
            v="text-default-full"
            className="relative w-[350px] shrink-0 min-h-[48px]"
            t={['تواصل مع القبول']}
            a={[[set('nav/support-from', 'excluded'), go('37-trainee-support-newrequest', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
