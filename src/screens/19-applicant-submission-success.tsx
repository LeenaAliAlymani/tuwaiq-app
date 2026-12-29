/** 19-Applicant-Submission-Success — Figma 165:1642 */
import { useRegistered } from '../app/activity';
import { Art, After, Screen, StatusBarSpace, Swap } from '../ui';
import { change, go, set } from '../lib/actions';
import { Button } from '../design-system/components';

export default function Screen19ApplicantSubmissionSuccess() {
  const a = useRegistered();
  return (
    <Screen name="19-applicant-submission-success" minHeight={721} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-center pt-[24px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <Swap
          id={'19-applicant-submission-success/280:7463'}
          set="registered-art"
          init="Step=1"
          className="relative w-[300px] h-[210px] shrink-0"
        >
          <div className="relative w-[300px] h-[210px] shrink-0">
            <After seconds={0.01} on={[change('registered-art', 'Step=2')]} />
            <Art name="shape-14" className="absolute left-[41px] top-[33px] text-action-primary opacity-[0.05]" />
            <div className="absolute left-[104px] w-[90.21px] top-[72px] h-[90.21px]">
              <div className="absolute left-[0px] w-[90.21px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4px] outline-solid -outline-offset-[4px] outline-tq-accent-default blur-[2px] opacity-[0.7]" />
              <Art name="check-58" className="absolute left-[16.61px] top-[15.49px] text-action-primary" />
            </div>
            <div className="absolute left-[36px] w-[12px] top-[40px] h-[12px] bg-art-light-mint rounded-[2px]" />
            <div className="absolute left-[70px] w-[8px] top-[18px] h-[8px] bg-art-light-violet rounded-[2px]" />
            <div className="absolute left-[250px] w-[12px] top-[30px] h-[12px] bg-art-blush rounded-[2px]" />
            <div className="absolute left-[222px] w-[8px] top-[96px] h-[8px] bg-theme-blue-text rounded-[2px]" />
            <div className="absolute left-[24px] w-[10px] top-[96px] h-[10px] bg-action-primary rounded-[2px]" />
            <div className="absolute left-[262px] w-[10px] top-[88px] h-[10px] bg-art-light-mint rounded-[2px]" />
            <div className="absolute left-[110px] w-[8px] top-[8px] h-[8px] bg-art-light-violet rounded-[2px]" />
            <div className="absolute left-[270px] w-[8px] top-[140px] h-[8px] bg-art-blush rounded-[2px]" />
            <div
              className="absolute origin-top-left w-[9px] h-[9px] left-[14px] top-[64px] bg-art-light-mint rounded-[2px]"
              style={{ transform: 'matrix(0.93, -0.36, 0.36, 0.93, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[7px] h-[12.6px] left-[52px] top-[66px] bg-art-light-violet rounded-[2px]"
              style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[8px] h-[8px] left-[92px] top-[40px] bg-art-blush rounded-[2px]"
              style={{ transform: 'matrix(1, 0.09, -0.09, 1, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[9px] h-[9px] left-[150px] top-[10px] bg-theme-blue-text rounded-[2px]"
              style={{ transform: 'matrix(0.95, 0.31, -0.31, 0.95, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[8px] h-[14.4px] left-[200px] top-[14px] bg-action-primary rounded-[2px]"
              style={{ transform: 'matrix(0.95, -0.33, 0.33, 0.95, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[7px] h-[7px] left-[232px] top-[58px] bg-art-light-mint rounded-[2px]"
              style={{ transform: 'matrix(0.99, -0.1, 0.1, 0.99, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[9px] h-[9px] left-[284px] top-[58px] bg-art-light-violet rounded-[2px]"
              style={{ transform: 'matrix(0.99, 0.12, -0.12, 0.99, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[7px] h-[12.6px] left-[290px] top-[112px] bg-art-blush rounded-[2px]"
              style={{ transform: 'matrix(0.94, 0.34, -0.34, 0.94, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[8px] h-[8px] left-[40px] top-[128px] bg-art-light-mint rounded-[2px]"
              style={{ transform: 'matrix(0.96, -0.29, 0.29, 0.96, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[7px] h-[7px] left-[18px] top-[108px] bg-art-light-violet rounded-[2px]"
              style={{ transform: 'matrix(1, -0.07, 0.07, 1, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[6px] h-[10.8px] left-[210px] top-[40px] bg-art-blush rounded-[2px]"
              style={{ transform: 'matrix(0.99, 0.16, -0.16, 0.99, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[7px] h-[7px] left-[176px] top-[26px] bg-theme-blue-text rounded-[2px]"
              style={{ transform: 'matrix(0.93, 0.37, -0.37, 0.93, 0, 0)' }}
            />
          </div>
        </Swap>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[32px] text-text-primary">وصلنا تسجيلك</p>
          <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
            نراجعه الآن، ويصلك إشعار عند ترشيحك.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
            <Art name="chart-48" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{a.title}</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                يبدأ {a.date}، {a.mode === 'حضوري' ? 'الرياض' : 'عن بعد'}
              </p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">رقم التسجيل</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">TQ-10482</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الحالة</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">مسجّل</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              تاريخ الإرسال
            </p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">الأحد 20 ديسمبر</p>
          </div>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-base">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['متابعة الطلب']}
          a={[[set('user/home', 'applicant'), go('20-applicant-tracker-nominated', 'forward')]]}
        />
        <Button
          v="text-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['العودة إلى الرئيسية']}
          a={[[set('user/home', 'applicant'), go('20b-applicant-home-status', 'fade')]]}
        />
      </div>
    </Screen>
  );
}
