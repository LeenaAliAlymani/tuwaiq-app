/** 27-Trainee-AbsenceExcuse-Default — Figma 166:2298 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { change, go } from '../lib/actions';
import { Button, Input, TopBar } from '../design-system/components';

export default function Screen27TraineeAbsenceexcuseDefault() {
  return (
    <Screen name="27-trainee-absenceexcuse-default" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['رفع عذر']}
        a={[[go('26-trainee-attendancelog-default', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <Input
          v="filled-3"
          className="relative w-full shrink-0"
          t={['يوم الغياب', '27|يوم الغياب|الاثنين 14 ديسمبر', 'الاثنين 14 ديسمبر', 'يوم الغياب']}
        />
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">سبب الغياب</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <Swap
              id={'27-trainee-absenceexcuse-default/166:2267'}
              set="filter-chip"
              init="State=Selected"
              t={{ label: 'مرضي' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Default')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-action-primary rounded-full"
                on={[change('filter-chip', 'State=Default')]}
              >
                <Art name="check-2" className="relative text-text-on-action" />
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">مرضي</p>
              </Tap>
            </Swap>
            <Swap
              id={'27-trainee-absenceexcuse-default/166:2271'}
              set="filter-chip"
              init="State=Default"
              t={{ label: 'عائلي' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">عائلي</p>
              </Tap>
            </Swap>
            <Swap
              id={'27-trainee-absenceexcuse-default/166:2273'}
              set="filter-chip"
              init="State=Default"
              t={{ label: 'طارئ' }}
              className="relative shrink-0 min-h-[44px]"
              on={[change('filter-chip', 'State=Selected')]}
            >
              <Tap
                className="relative shrink-0 min-h-[44px] flex gap-[4px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
                on={[change('filter-chip', 'State=Selected')]}
              >
                <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">طارئ</p>
              </Tap>
            </Swap>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">اكتب عذرك</p>
          <div className="relative w-full min-h-[96px] shrink-0 flex flex-col items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              كنت مريضة ولم أستطع الحضور، وأرفقت التقرير الطبي.
            </p>
          </div>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">49 من 500 حرف</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المستند (اختياري)</p>
          <Tap
            className="relative w-full shrink-0 flex flex-col gap-[8px] items-center pt-[24px] pb-[24px] pr-[24px] pl-[24px] bg-surface-sheet rounded-[16px] outline-[1px] outline-dashed -outline-offset-[1px] outline-border-strong"
            on={[go('27b-trainee-absenceexcuse-attachmenu', 'fade')]}
          >
            <Art name="camera" className="relative text-icon-default" />
            <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">صوّر المستند أو ارفعه</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
              صورة أو PDF، حتى 10 ميجابايت
            </p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-warning rounded-[12px]">
          <Art name="alert-20" className="relative text-text-warning" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
            غياب يومين أو أكثر دون عذر قد يحرمك من الشهادة. لديك الآن يوم واحد.
          </p>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إرسال العذر']}
          a={[[go('27c-trainee-absenceexcuse-sent', 'forward')]]}
        />
        <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">يصلك إشعار بعد مراجعته.</p>
      </div>
    </Screen>
  );
}
