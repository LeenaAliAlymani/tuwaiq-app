import { clearFilters, chosen, noFilters, saveFilters, useFilters, without } from '../app/discover';
import { ArtNoResults, Button } from '../design-system/components';
import { call, open, set } from '../lib/actions';
import { Art } from './Art';
import { Tap } from './Tap';

/** خيارات التصفية المفعّلة، وكل واحد ينشال بضغطة */
export function ActiveFilters() {
  const filters = useFilters();
  const list = chosen(filters);
  if (!list.length) return null;
  return (
    <div className="relative w-full shrink-0 flex flex-wrap gap-[8px] items-center">
      {list.map(({ key, value }) => (
        <button
          key={key + value}
          type="button"
          aria-label={`إزالة ${value}`}
          onClick={() => saveFilters(without(filters, key, value))}
          className="tap shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
        >
          <span className="whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{value}</span>
          <Art name="x-16" className="relative text-icon-default" />
        </button>
      ))}
      {list.length > 1 && (
        <button
          type="button"
          onClick={() => saveFilters(noFilters)}
          className="tap shrink-0 min-h-[44px] px-[8px] text-[14px] font-semibold leading-[20px] text-text-action"
        >
          إزالة الكل
        </button>
      )}
    </div>
  );
}

/** ما فيه نتائج: يزيل التصفية أو يطلب تنبيه */
export function NothingFound({ text, clear }: { text?: string; clear?: () => void }) {
  return (
    <div className="relative w-full shrink-0 flex justify-center items-center pt-[8px]">
      <div className="relative w-[310px] max-w-full shrink-0 flex flex-col gap-[16px] items-center">
        <ArtNoResults v="default" className="relative w-[267px] h-[210px] shrink-0" />
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">ما لقينا نشاطًا مطابقًا</p>
          <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
            {text ?? 'أزل خيارًا من التصفية، أو فعّل التنبيه ليصلك أي نشاط مشابه.'}
          </p>
        </div>
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={[clear ? 'مسح البحث' : 'إزالة التصفية']}
          a={[[call(clear ?? clearFilters)]]}
        />
        <Tap
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] rounded-[12px]"
          on={[
            set('toast/title', 'بنذكّرك'),
            set('toast/body', 'يوصلك إشعار أول ما يفتح التسجيل.'),
            open('00c-shared-toastoverlay', 'fade'),
          ]}
        >
          <div className="relative w-[24px] shrink-0 h-[24px]">
            <Art name="vector-3" className="absolute left-[3px] top-[2px] text-text-action" />
          </div>
          <p className="shrink-0 whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">نبّهني عند توفره</p>
        </Tap>
      </div>
    </div>
  );
}
