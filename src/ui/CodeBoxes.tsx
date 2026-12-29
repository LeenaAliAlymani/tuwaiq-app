import { useRef } from 'react';
import { cx } from '../lib/cx';

/** الرمز التجريبي: أول ضغطة تعبّيه مثل التعبئة التلقائية من الرسائل */
export const sampleCode = '5824';

/** أربع خانات لرمز التحقق فوقها حقل واحد حقيقي */
export function CodeBoxes({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div dir="ltr" className="relative w-full shrink-0 flex gap-[12px] justify-center">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={cx(
            'flex-1 max-w-[68px] h-[64px] grid place-items-center bg-surface-elevated rounded-[16px] text-[20px] font-semibold leading-[28px] text-text-primary outline-solid',
            error
              ? 'outline-[2px] -outline-offset-[2px] outline-status-alert'
              : 'outline-[1px] -outline-offset-[1px] outline-border-default',
          )}
        >
          {value[i]}
        </span>
      ))}
      <input
        ref={input}
        aria-label="رمز التحقق"
        aria-invalid={error}
        value={value}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={4}
        onFocus={() => value || error || onChange(sampleCode)}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 4))}
        className="absolute inset-0 w-full h-full opacity-0 text-[16px]"
      />
    </div>
  );
}
