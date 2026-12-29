import { useRef, type ReactNode } from 'react';
import { getState, setField, useStore } from '../lib/store';
import { cx } from '../lib/cx';
import { Art } from './Art';
import { Chip, ChipRail } from './Chips';

/** قيمة الحقل المحفوظة، أو القيمة المبدئية */
export const useField = (id: string, initial = '') => useStore((s) => s.fields[id] ?? initial);
export const field = (id: string, initial = '') => getState().fields[id] ?? initial;

/** رقائق يختار منها واحدة، ويبقى الاختيار محفوظًا */
export function ChipPick({ id, options, initial, rail }: { id: string; options: string[]; initial?: string; rail?: boolean }) {
  const value = useField(id, initial ?? options[0]);
  const pick = (v: string) => setField(id, v);
  if (rail) return <ChipRail options={options} value={value} onPick={pick} />;
  return (
    <div className="relative w-full shrink-0 flex flex-wrap gap-[8px] items-center">
      {options.map((o) => (
        <Chip key={o} label={o} on={o === value} onClick={() => pick(o)} />
      ))}
    </div>
  );
}

/** خياران أو ثلاثة في شريط واحد */
export function SegmentPick({ id, options, initial }: { id: string; options: string[]; initial: string }) {
  const value = useField(id, initial);
  return (
    <div
      role="radiogroup"
      className="relative w-full shrink-0 flex gap-[4px] items-center p-[4px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
    >
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === value}
          onClick={() => setField(id, o)}
          className={cx(
            'tap flex-1 min-w-0 min-h-[44px] rounded-full whitespace-nowrap text-[14px] font-semibold leading-[20px]',
            o === value ? 'bg-action-primary text-text-on-action' : 'text-text-secondary',
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/** خيارات بمربعات متساوية، وبعضها قد يكون غير متاح */
export function TilePick({
  id,
  options,
  initial,
  tall,
}: {
  id: string;
  options: { value: string; label: ReactNode; off?: boolean }[];
  initial: string;
  tall?: boolean;
}) {
  const value = useField(id, initial);
  return (
    <div role="radiogroup" className="relative w-full shrink-0 flex gap-[8px] items-center">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          disabled={o.off}
          onClick={() => setField(id, o.value)}
          className={cx(
            'flex-1 min-w-0 flex flex-col justify-center items-center rounded-[12px] text-[14px] font-semibold leading-[20px]',
            tall ? 'min-h-[64px]' : 'min-h-[44px]',
            o.off
              ? 'bg-surface-disabled text-text-secondary line-through'
              : o.value === value
                ? 'tap bg-action-primary text-text-on-action'
                : 'tap bg-surface-sheet text-text-primary outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** مربع كتابة بعدّاد حروف */
export function TextArea({
  id,
  initial = '',
  label,
  placeholder,
  max = 500,
  slash,
  count = true,
}: {
  id: string;
  initial?: string;
  label: string;
  placeholder?: string;
  max?: number;
  /** العدّاد داخل المربع بصيغة 0 / 500 */
  slash?: boolean;
  count?: boolean;
}) {
  const value = useField(id, initial);
  return (
    <>
      <div
        className={cx(
          'relative w-full shrink-0 flex flex-col p-[12px] rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong focus-within:outline-[2px] focus-within:outline-border-focus',
          slash ? 'bg-surface-base' : 'bg-surface-sheet',
        )}
      >
        <textarea
          aria-label={label}
          value={value}
          maxLength={max}
          rows={3}
          placeholder={placeholder}
          onChange={(e) => setField(id, e.target.value)}
          dir="auto"
          className="field min-h-[72px] text-right text-[16px] font-normal leading-[24px] text-text-primary placeholder:text-text-secondary"
        />
        {slash && count && (
          <p dir="ltr" className="w-full text-left text-[12px] font-medium leading-[16px] text-text-secondary">
            {value.length} / {max}
          </p>
        )}
      </div>
      {!slash && count && (
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
          {value.length} من {max} حرف
        </p>
      )}
    </>
  );
}

const sizeOf = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} ميجابايت` : `${Math.max(1, Math.round(n / 1024))} كيلوبايت`);
const filesOf = (v: string): { name: string; size: string }[] => {
  try {
    return JSON.parse(v || '[]');
  } catch {
    return [];
  }
};

/** رفع ملف من الجهاز: يفتح منتقي الجوال (الألبوم والكاميرا والملفات). الاسم والحجم فقط يُحفظان، والملف ما يغادر الجهاز */
export function UploadBox({
  id,
  icon = 'upload',
  title,
  hint,
  accept = 'image/*,application/pdf',
  maxMb = 50,
}: {
  id: string;
  icon?: string;
  title: string;
  hint: string;
  accept?: string;
  maxMb?: number;
}) {
  const files = filesOf(useField(`${id}|files`));
  const error = useField(`${id}|error`);
  const input = useRef<HTMLInputElement>(null);
  const save = (list: typeof files) => setField(`${id}|files`, JSON.stringify(list));
  return (
    <div className="relative w-full shrink-0 flex flex-col gap-[8px]">
      {files.map((f, i) => (
        <div
          key={f.name + i}
          className="w-full flex gap-[12px] items-center p-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
        >
          <Art name="check-20" className="relative text-text-success" />
          <div className="flex-1 min-w-0">
            <p className="truncate text-right text-[16px] font-semibold leading-[24px] text-text-primary">{f.name}</p>
            <p className="text-right text-[14px] font-normal leading-[20px] text-text-secondary">{f.size}، تم الرفع</p>
          </div>
          <button
            type="button"
            aria-label={`حذف ${f.name}`}
            className="tap w-[44px] h-[44px] grid place-items-center text-icon-default"
            onClick={() => save(files.filter((_, k) => k !== i))}
          >
            <Art name="x-20" className="relative" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => input.current?.click()}
        className="tap w-full flex flex-col gap-[8px] items-center p-[24px] bg-surface-sheet rounded-[16px] outline-[1px] outline-dashed -outline-offset-[1px] outline-border-strong"
      >
        <Art name={icon} className="relative text-icon-default" />
        <span className="text-[16px] font-semibold leading-[24px] text-text-primary">{files.length ? 'أضف ملفًا آخر' : title}</span>
        <span className="text-[14px] font-normal leading-[20px] text-text-secondary">{hint}</span>
      </button>
      {error && (
        <p role="alert" className="w-full text-right text-[14px] font-normal leading-[20px] text-text-error">
          {error}
        </p>
      )}
      <input
        ref={input}
        type="file"
        accept={accept}
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (!f) return;
          const big = f.size > maxMb * 1048576;
          setField(`${id}|error`, big ? `الملف أكبر من ${maxMb} ميجابايت، اختر ملفًا أصغر.` : '');
          if (!big) save([...files, { name: f.name, size: sizeOf(f.size) }]);
        }}
      />
    </div>
  );
}

/** اختيار واحد من خيارين بدائرة */
export function RadioPick({ id, options, initial }: { id: string; options: string[]; initial: string }) {
  const value = useField(id, initial);
  return (
    <div role="radiogroup" className="relative w-full shrink-0 flex gap-[16px] items-center">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === value}
          onClick={() => setField(id, o)}
          className="tap min-h-[44px] flex gap-[8px] items-center text-[16px] font-normal leading-[24px] text-text-primary"
        >
          <span
            className={cx(
              'w-[24px] h-[24px] rounded-full grid place-items-center bg-surface-base outline-[2px] outline-solid -outline-offset-[2px]',
              o === value ? 'outline-action-primary' : 'outline-border-strong',
            )}
          >
            {o === value && <span className="w-[12px] h-[12px] rounded-full bg-action-primary" />}
          </span>
          {o}
        </button>
      ))}
    </div>
  );
}
