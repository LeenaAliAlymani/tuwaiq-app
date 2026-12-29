/** 22-Applicant-Status-AutoExcluded — Figma 165:1991 */
import { agentsFull } from '../data/activities';
import { ActivityCard } from '../ui/ActivityCard';
import { useRegistered } from '../app/activity';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, open, set } from '../lib/actions';
import { Button, SectionHeader, StatusTag, TopBar } from '../design-system/components';

export default function Screen22ApplicantStatusAutoexcluded() {
  const a = useRegistered();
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
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{a.title}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              يبدأ {a.date}، {a.mode === 'حضوري' ? 'الرياض' : 'عن بعد'}
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <StatusTag v="neutral" className="relative h-[24px] shrink-0" t={['اكتملت المقاعد']} />
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">لم نتمكن من مراجعة تسجيلك</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            السبب اكتمال العدد، وليس تقييمًا لك. بياناتك محفوظة لتسجيلك القادم.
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
          <ActivityCard
            item={agentsFull}
            className="w-full"
            on={[set('nav/details-from', 'excluded'), go('13-visitor-activitydetails-open', 'forward')]}
          />
        </div>
        <div className="relative w-full shrink-0 flex justify-start items-center">
          <Button
            v="text-default-full"
            className="relative w-full shrink-0 min-h-[48px]"
            t={['تواصل مع القبول']}
            a={[[set('nav/support-from', 'excluded'), go('37-trainee-support-newrequest', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
