import { StatusTag, TrackerStep } from '../design-system/components';
import { useField } from './Form';

const names: Record<string, string> = { اعتيادية: 'إجازة اعتيادية', مرضية: 'إجازة مرضية', 'استئذان ساعتين': 'استئذان ساعتين' };

export function useLeave() {
  const type = names[useField('57|نوع الإجازة', 'اعتيادية')];
  const from = useField('57|من تاريخ|الخميس 31 ديسمبر', 'الخميس 31 ديسمبر');
  const to = useField('57|إلى تاريخ|الخميس 31 ديسمبر', 'الخميس 31 ديسمبر');
  const when = type === 'استئذان ساعتين' ? from : from === to ? `${from}، يوم واحد` : `من ${from} إلى ${to}`;
  return { type, when };
}

/** آخر طلب إجازة أرسله المدرب، بنفس النوع والتاريخ اللي اختارهم */
export function PendingLeave() {
  const { type, when } = useLeave();
  return (
    <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
        <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{type}</p>
        <StatusTag v="warning" className="relative shrink-0 h-[24px]" t={['قيد المراجعة']} />
      </div>
      <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">{when}</p>
      <div className="relative w-full shrink-0 flex flex-col items-start pt-[12px]">
        <TrackerStep v="done-no" className="relative w-full shrink-0" t={['أرسلت الطلب', 'الأحد 20 ديسمبر، 9:41 ص']} />
        <TrackerStep v="current-no" className="relative w-full shrink-0" t={['مراجعة المشرف', 'يوصلك إشعار لما يراجعه المشرف.']} />
        <TrackerStep v="upcoming-yes" className="relative w-full shrink-0" t={['القرار', 'يطلع لك هنا وفي الإشعارات.']} />
      </div>
    </div>
  );
}
