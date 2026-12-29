import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { setField } from '../lib/store';
import { useField } from './Form';
import { Art } from './Art';

const box = 'relative w-full min-h-[56px] shrink-0 flex gap-[10px] items-center px-[16px] bg-surface-elevated rounded-[16px] outline-solid';
export const boxLine = (bad?: boolean) =>
  bad
    ? 'outline-[2px] -outline-offset-[2px] outline-status-alert'
    : 'outline-[1px] -outline-offset-[1px] outline-border-default focus-within:outline-[2px] focus-within:-outline-offset-[2px] focus-within:outline-border-focus';

/** عنوان وحقل ورسالة خطأ تحته */
export function Box({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div className="relative w-full shrink-0 flex flex-col gap-[8px]">
      <p className={cx('text-right text-[14px] font-semibold leading-[20px]', error ? 'text-text-error' : 'text-text-primary')}>{label}</p>
      <div className={cx(box, boxLine(!!error))}>{children}</div>
      {error && (
        <p role="alert" className="text-right text-[12px] font-medium leading-[16px] text-text-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** حقل دخول وتسجيل. أول ضغطة تعبّيه ببيانات تجريبية جاهزة، وتقدر تعدلها، عشان محد يحتاج يكتب بياناته */
export function BoxField({
  id,
  label,
  icon,
  placeholder,
  sample,
  error,
  mode,
  onBlur,
}: {
  id: string;
  label: string;
  icon: string;
  placeholder: string;
  sample: string;
  error?: string;
  mode?: 'numeric' | 'email';
  onBlur?: () => void;
}) {
  const value = useField(id);
  return (
    <Box label={label} error={error}>
      <Art name={icon} className={cx('relative', error ? 'text-status-alert' : 'text-icon-default')} />
      <input
        aria-label={label}
        aria-invalid={!!error}
        value={value}
        placeholder={placeholder}
        inputMode={mode}
        autoComplete="off"
        enterKeyHint="done"
        dir={value && /^[\w@.+\s-]+$/.test(value) ? 'ltr' : 'auto'}
        onFocus={() => value || setField(id, sample)}
        onBlur={onBlur}
        onChange={(e) => setField(id, e.target.value)}
        className="field text-right text-[16px] font-normal leading-[24px] text-text-primary placeholder:text-text-secondary"
      />
    </Box>
  );
}
