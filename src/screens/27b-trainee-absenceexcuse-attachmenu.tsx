/** 27b-Trainee-AbsenceExcuse-AttachMenu — Figma 306:8037 */
import { Art, Screen, StatusBarSpace, Symbol, Tap } from '../ui';
import { go } from '../lib/actions';
import { Button, FilterChip, TopBar } from '../design-system/components';

export default function Screen27bTraineeAbsenceexcuseAttachmenu() {
  return (
    <Screen name="27b-trainee-absenceexcuse-attachmenu" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['رفع عذر']}
        a={[[go('27-trainee-absenceexcuse-default', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">سبب الغياب</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <FilterChip v="selected" className="relative shrink-0 min-h-[44px]" t={['مرضي']} />
            <FilterChip v="default" className="relative shrink-0 min-h-[44px]" t={['عائلي']} />
            <FilterChip v="default" className="relative shrink-0 min-h-[44px]" t={['طارئ']} />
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
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-center pt-[24px] pb-[24px] pr-[24px] pl-[24px] bg-surface-sheet rounded-[16px] outline-[1px] outline-dashed -outline-offset-[1px] outline-border-strong">
            <Art name="camera" className="relative text-icon-default" />
            <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">صوّر المستند أو ارفعه</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
              صورة أو PDF، حتى 10 ميجابايت
            </p>
          </div>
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
      <Tap
        className="absolute left-[calc(50%-119px)] w-[238px] bottom-[calc(159px+var(--sab))] flex flex-col items-center pt-[10px] pb-[10px]"
        dir="ltr"
        on={[go('27-trainee-absenceexcuse-default', 'fade')]}
      >
        <div className="absolute left-[0px] w-[238px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[0px] w-[238px] top-[0px] bottom-[0px] bg-ios-material/86 rounded-[34px] backdrop-blur-[12px] overflow-hidden"
            style={{ boxShadow: '0px 8px 48px 0px #00000040' }}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-center pr-[16px] pl-[16px]">
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="image" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Photo Library
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="camera" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Take Photo or Video
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="folder" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Choose Files
                </p>
              </div>
            </div>
          </div>
        </div>
      </Tap>
    </Screen>
  );
}
