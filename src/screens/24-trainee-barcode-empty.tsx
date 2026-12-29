/** 24-Trainee-Barcode-Empty — Figma 192:9315 */
import { Screen, StatusBarSpace } from '../ui';
import { go } from '../lib/actions';
import { ArtBarcode, Button, TopBar } from '../design-system/components';

export default function Screen24TraineeBarcodeEmpty() {
  return (
    <Screen name="24-trainee-barcode-empty" layout="flex flex-col items-start" className="bg-surface-brand-soft">
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['رمز QR']} a={[[go('23-trainee-home-default', 'back')]]} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtBarcode v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">رمزك غير جاهز</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              يظهر بعد انضمامك الرسمي إلى معسكر.
            </p>
          </div>
        </div>
        <Button
          v="primary-default-full"
          className="relative w-[310px] min-h-[48px] shrink-0"
          t={['متابعة الطلب']}
          a={[[go('20-applicant-tracker-nominated', 'forward')]]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
