/** 18-Applicant-Review-Default — Figma 165:1526 */
import { useActivity } from '../app/activity';
import { theKind } from '../data/catalog';
import { usePerson } from '../app/people';
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { go, open, set, when, ref, eq } from '../lib/actions';
import { TopBar } from '../design-system/components';

export default function Screen18ApplicantReviewDefault() {
  const a = useActivity();
  const who = usePerson();
  return (
    <Screen name="18-applicant-review-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['مراجعة التسجيل']}
        a={[
          [
            when(
              [eq(ref('nav/form-from'), 'exec'), [go('60-executive-programdetails-registration-assumption', 'back')]],
              [eq(ref('nav/form-from'), 'incomplete'), [go('16-applicant-profile-incomplete', 'back')]],
              [true, [go('13-visitor-activitydetails-open', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
          أخذنا بياناتك من حسابك، فلا تحتاج إلى إدخالها.
        </p>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[4px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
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
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الفترة</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
              من {a.date.replace(/^\S+ /, '')}، {a.length}
            </p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">نمط الحضور</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">
              {a.mode === 'حضوري' ? 'حضوري، الرياض' : 'عن بعد'}
            </p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الأيام</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">الأحد إلى الخميس</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col items-start pt-[4px] pb-[12px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] justify-start items-center">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">بيانات التواصل</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الاسم</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">{who.name}</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الجوال</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">{`0${who.phone}`}</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">البريد</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">{who.email}</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col items-start pt-[4px] pb-[12px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] justify-start items-center">
            <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المؤهل والخبرة</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">المؤهل</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">بكالوريوس</p>
          </div>
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">مستواك</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">مبتدئ</p>
          </div>
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-full shrink-0 min-h-[44px] flex gap-[12px] justify-start items-center"
          on={[
            when(
              [eq(ref('form/consent'), 'On'), [set('form/consent', 'Off'), set('form/submit-state', 'Disabled')]],
              [true, [set('form/consent', 'On'), set('form/submit-state', 'Default')]],
            ),
          ]}
        >
          <Swap
            id={'18-applicant-review-default/165:1515'}
            set="selector"
            init="Kind=Checkbox, State=Off"
            bind={{ State: 'form/consent' }}
            className="relative w-[24px] shrink-0 h-[24px]"
          >
            <div className="relative w-[24px] shrink-0 h-[24px] bg-surface-base rounded-[8px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden" />
          </Swap>
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
            أؤكد صحة بياناتي وتفرغي طوال فترة {theKind[a.kind]}.
          </p>
        </Tap>
        <Swap
          id={'18-applicant-review-default/165:1520'}
          set="button"
          init="Type=Primary, State=Disabled, Size=Full"
          bind={{ State: 'form/submit-state' }}
          t={{ label: 'إرسال الطلب' }}
          className="relative w-full min-h-[48px] shrink-0"
          on={[
            when(
              [eq(ref('form/consent'), 'On'), [open('sheet-18b-applicant-review-confirmdialog', 'sheet')]],
              [true, [set('form/submit-state', 'Disabled')]],
            ),
          ]}
        >
          <Tap
            className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-disabled rounded-[12px]"
            on={[
              when(
                [eq(ref('form/consent'), 'On'), [open('sheet-18b-applicant-review-confirmdialog', 'sheet')]],
                [true, [set('form/submit-state', 'Disabled')]],
              ),
            ]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
              إرسال الطلب
            </p>
          </Tap>
        </Swap>
      </div>
    </Screen>
  );
}
