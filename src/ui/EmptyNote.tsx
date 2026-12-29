import { ArtCamp, Button } from '../design-system/components';
import { go } from '../lib/actions';
import { useVar } from '../lib/store';

/** حساب جديد سجّل دخوله وما اشترك في شيء بعد */
export const useIsNew = () => useVar('user/home') === 'new';

/** حالة فاضية داخل صفحات الحساب */
export function EmptyNote({ title, text }: { title: string; text: string }) {
  return (
    <div className="wide-row relative w-full flex-1 shrink-0 flex flex-col gap-[24px] justify-center items-center pb-[80px]">
      <ArtCamp v="default" className="relative w-[267px] h-[210px] shrink-0" />
      <div className="w-full flex flex-col gap-[8px] text-center">
        <p className="text-[20px] font-bold leading-[28px] text-text-primary">{title}</p>
        <p className="text-[16px] font-normal leading-[24px] text-text-secondary">{text}</p>
      </div>
      <Button
        v="primary-default-full"
        className="relative w-[310px] min-h-[48px] shrink-0"
        t={['اكتشف الأنشطة']}
        a={[[go('10-visitor-activities-all', 'forward')]]}
      />
    </div>
  );
}
