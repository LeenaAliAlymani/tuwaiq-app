/** 27-Trainee-AbsenceExcuse-Default — Figma 166:2298 */
import { required } from '../app/personal';
import { UploadBox } from '../ui/Form';
import { TextArea } from '../ui/Form';
import { ChipPick } from '../ui/Form';
import { Art, Screen, StatusBarSpace } from '../ui';
import { open, go } from '../lib/actions';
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
          <ChipPick id="27|سبب الغياب" options={['مرضي', 'عائلي', 'طارئ']} initial="مرضي" />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">اكتب عذرك</p>
          <TextArea id="27|عذر" label="اكتب عذرك" initial="كنت مريضة ولم أستطع الحضور، وأرفقت التقرير الطبي." />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المستند (اختياري)</p>
          <UploadBox id="27|مرفق" icon="camera" title="صوّر المستند أو ارفعه" hint="صورة أو PDF، حتى 10 ميجابايت" maxMb={10} />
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
          a={[
            [
              required([['27|عذر', 'كنت مريضة ولم أستطع الحضور، وأرفقت التقرير الطبي.', 'اكتب عذرك']], 'سطر واحد يكفي ليراجعه الفريق.'),
              open('sheet-27d-trainee-absenceexcuse-confirm', 'sheet'),
            ],
          ]}
        />
        <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">يصلك إشعار بعد مراجعته.</p>
      </div>
    </Screen>
  );
}
