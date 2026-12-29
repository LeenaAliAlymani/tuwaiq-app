import { Art } from './Art';
import { cx } from '../lib/cx';

/** زر اختيار بشكل رقاقة (إضافة / Filter Chip) */
export function Chip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cx(
        'tap shrink-0 min-h-[44px] flex gap-[4px] items-center pr-[16px] pl-[16px] rounded-full whitespace-nowrap text-[14px] font-semibold leading-[20px]',
        on
          ? 'bg-action-primary text-text-on-action'
          : 'bg-surface-sheet text-text-primary outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
      )}
    >
      {on && <Art name="check-2" className="relative" />}
      {label}
    </button>
  );
}

/** صف رقائق يختار منه واحدة، ويُسحب أفقيًا داخل حدود الشاشة */
export function ChipRail({ options, value, onPick }: { options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div className="bleed-rail flex gap-[8px] items-center">
      {options.map((o) => (
        <Chip key={o} label={o} on={o === value} onClick={() => onPick(o)} />
      ))}
    </div>
  );
}
