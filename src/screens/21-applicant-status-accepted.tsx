/** 21-Applicant-Status-Accepted — Figma 165:1930 */
import { useRegistered } from '../app/activity';
import { examOf } from '../data/catalog';
import { Art, After, Screen, Swap, Tap } from '../ui';
import { change, go, open, set } from '../lib/actions';
import { Button, ListRow } from '../design-system/components';

export default function Screen21ApplicantStatusAccepted() {
  const a = useRegistered();
  return (
    <Screen name="21-applicant-status-accepted" layout="flex flex-col items-start" className="bg-surface-base">
      <div className="relative w-full h-[416px] shrink-0 bleed-bar bg-art-ridge-mid overflow-hidden">
        <div className="absolute inset-x-0 top-[396px] h-[60px] bg-surface-base rounded-[28px]" />
        <Art name="logo-horizontal-2" className="absolute left-[calc(50%-73.44px)] top-[68px] text-text-on-action" />
        <p className="absolute left-[20px] right-[20px] top-[112px] h-[48px] text-center text-[40px] font-bold leading-[48px] text-text-on-action">
          حيّاك في طويق
        </p>
        <Swap
          id={'21-applicant-status-accepted/311:9253'}
          set="welcome-art"
          init="Step=1"
          className="absolute left-[calc(50%-150.5px)] w-[300px] top-[164px] h-[170px]"
        >
          <div className="absolute left-[calc(50%-150.5px)] w-[300px] top-[164px] h-[170px]">
            <After seconds={0.01} on={[change('welcome-art', 'Step=2')]} />
            <Art name="shape-78" className="absolute left-[98px] top-[82px] text-art-ridge-far" />
            <Art name="shape-19" className="absolute left-[98px] top-[82px] text-art-sun" />
            <Art name="shape-21" className="absolute left-[132px] top-[78px] text-art-ridge-front" />
            <Art name="0" className="absolute left-[150px] top-[40px] text-type-program" />
            <Art name="1" className="absolute left-[164px] top-[88px] text-type-program" />
            <Art name="2" className="absolute left-[76px] top-[28px] text-art-ridge-far" />
            <Art name="3" className="absolute left-[206px] top-[20px] text-art-sun" />
            <div
              className="absolute origin-top-left w-[16px] h-[16px] left-[40px] top-[64px] bg-art-ridge-far rounded-[2px]"
              style={{ transform: 'matrix(0.97, 0.26, -0.26, 0.97, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[14px] h-[14px] left-[62px] top-[112px] bg-art-sun rounded-[2px]"
              style={{ transform: 'matrix(0.99, -0.14, 0.14, 0.99, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[16px] h-[16px] left-[112px] top-[8px] bg-art-ridge-far rounded-[2px]"
              style={{ transform: 'matrix(0.87, -0.5, 0.5, 0.87, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[18px] h-[18px] left-[140px] top-[14px] bg-type-program rounded-[2px]"
              style={{ transform: 'matrix(0.98, 0.21, -0.21, 0.98, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[20px] h-[20px] left-[176px] top-[42px] bg-type-meet rounded-[2px]"
              style={{ transform: 'matrix(0.94, -0.34, 0.34, 0.94, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[16px] h-[16px] left-[182px] top-[4px] bg-text-on-action rounded-[2px]"
              style={{ transform: 'matrix(0.99, 0.14, -0.14, 0.99, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[16px] h-[16px] left-[250px] top-[66px] bg-type-meet rounded-[2px]"
              style={{ transform: 'matrix(0.97, -0.24, 0.24, 0.97, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[20px] h-[20px] left-[222px] top-[104px] bg-type-camp rounded-[2px]"
              style={{ transform: 'matrix(0.99, 0.1, -0.1, 0.99, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[14px] h-[14px] left-[264px] top-[24px] bg-type-program rounded-[2px]"
              style={{ transform: 'matrix(0.91, -0.41, 0.41, 0.91, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[18px] h-[18px] left-[198px] top-[128px] bg-type-meet rounded-[2px]"
              style={{ transform: 'matrix(0.95, -0.31, 0.31, 0.95, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[14px] h-[14px] left-[236px] top-[140px] bg-text-on-action rounded-[2px]"
              style={{ transform: 'matrix(0.97, 0.24, -0.24, 0.97, 0, 0)' }}
            />
            <div
              className="absolute origin-top-left w-[14px] h-[14px] left-[170px] top-[144px] bg-art-sun rounded-[2px]"
              style={{ transform: 'matrix(0.98, -0.17, 0.17, 0.98, 0, 0)' }}
            />
          </div>
        </Swap>
        <p className="absolute left-[20px] right-[20px] top-[330px] h-[56px] text-center whitespace-pre-line text-[20px] font-bold leading-[28px] text-text-on-action">
          {'من بين عدد كبير من المرشحين\nاخترناك … لأنك قدّها!'}
        </p>
        <div className="absolute inset-x-0 top-[59px] flex justify-start items-center pt-[4px] pb-[4px] pr-[12px] pl-[12px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[go('20-applicant-tracker-nominated', 'back')]}
            label="رجوع"
          >
            <Art name="chevron-right-24" className="relative text-text-on-action" />
          </Tap>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
            أكّد انضمامك قبل {examOf(a).confirm}
          </p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            {a.title}، يبدأ {a.date}.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start pt-[8px] pb-[8px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <ListRow v="none" className="relative w-full shrink-0" t={['تأكيد الحضور', 'مكتمل']} />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-3"
            className="relative w-full shrink-0"
            t={['مقر المعسكر', 'الرياض، القاعة 3']}
            a={[
              [set('toast/title', 'نفتح لك الخريطة'), set('toast/body', 'موقع المعسكر: الرياض.'), open('00c-shared-toastoverlay', 'fade')],
            ]}
          />
        </div>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
          توقّع اتفاقية التدريب حضوريًا في أول يوم.
        </p>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إكمال الانضمام']}
          a={[[set('user/home', 'trainee'), go('23-trainee-home-default', 'forward')]]}
        />
      </div>
    </Screen>
  );
}
