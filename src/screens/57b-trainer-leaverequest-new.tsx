/** 57b-Trainer-LeaveRequest-New — Figma 524:27516 */
import { UploadBox } from '../ui/Form';
import { TextArea } from '../ui/Form';
import { ChipPick } from '../ui/Form';
import { Art, Screen, StatusBarSpace } from '../ui';
import { open, go } from '../lib/actions';
import { Button, Input, TopBar } from '../design-system/components';

export default function Screen57bTrainerLeaverequestNew() {
  return (
    <Screen name="57b-trainer-leaverequest-new" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['طلب إجازة']}
        a={[[go('57-trainer-leaverequest-tracking', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نوع الإجازة</p>
          <ChipPick id="57|نوع الإجازة" options={['اعتيادية', 'مرضية', 'استئذان ساعتين']} initial="اعتيادية" />
        </div>
        <Input
          v="filled-3"
          className="relative w-full shrink-0"
          t={['من تاريخ', '57|من تاريخ|الخميس 31 ديسمبر', 'الخميس 31 ديسمبر', 'من تاريخ']}
        />
        <Input
          v="filled-3"
          className="relative w-full shrink-0"
          t={['إلى تاريخ', '57|إلى تاريخ|الخميس 31 ديسمبر', 'الخميس 31 ديسمبر', 'إلى تاريخ']}
        />
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">سبب الإجازة</p>
          <TextArea id="57|سبب" label="سبب الإجازة" initial="موعد عائلي، وتم التنسيق مع المدربة سارة لتغطية الجلسة." count={false} />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">مرفق (اختياري)</p>
          <UploadBox id="57|مرفق" icon="upload" title="أضف ملفًا أو صورة" hint="صورة أو PDF، حتى 10 ميجابايت" maxMb={10} />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Button
            v="primary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['إرسال الطلب']}
            a={[[open('sheet-57d-trainer-leaverequest-confirm', 'sheet')]]}
          />
          <Button
            v="secondary-default-full"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['إلغاء']}
            a={[[go('57-trainer-leaverequest-tracking', 'forward')]]}
          />
        </div>
      </div>
    </Screen>
  );
}
