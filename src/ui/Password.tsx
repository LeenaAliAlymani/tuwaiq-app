import { useState } from 'react';
import { cx } from '../lib/cx';
import { Art } from './Art';

const Icon = ({ d }: { d: string[] }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {d.map((p) => (
      <path key={p} d={p} />
    ))}
  </svg>
);
const lock = ['M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z', 'M7 11V7a5 5 0 0 1 10 0v4'];
const eyeOff = [
  'M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49',
  'M14.084 14.158a3 3 0 0 1-4.242-4.242',
  'M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143',
  'm2 2 20 20',
];

/** قيمة تجريبية جاهزة عشان محد يحتاج يكتب كلمة مروره الحقيقية */
export const sample = 'Tuwaiq2026';

/** حقل كلمة مرور بزر إظهار. ما تُحفظ أبدًا، لا على الجهاز ولا خارجه */
export function SecretField({
  label,
  value,
  onText,
  tone = 'text-icon-default',
  placeholder,
}: {
  label: string;
  value?: string;
  onText?: (v: string) => void;
  tone?: string;
  placeholder?: string;
}) {
  const [own, setOwn] = useState(value ?? '');
  const [shown, setShown] = useState(false);
  return (
    <>
      <span className={cx('shrink-0', tone)}>
        <Icon d={lock} />
      </span>
      <input
        type={shown ? 'text' : 'password'}
        aria-label={label}
        value={onText ? value : own}
        autoComplete="new-password"
        dir={(onText ? value : own) ? 'ltr' : 'auto'}
        enterKeyHint="done"
        placeholder={placeholder}
        onFocus={() => (onText ? value || onText(sample) : own || setOwn(sample))}
        onChange={(e) => (onText ? onText(e.target.value) : setOwn(e.target.value))}
        className="field text-right text-[16px] font-normal leading-[24px] text-text-primary placeholder:text-text-secondary"
      />
      <button
        type="button"
        aria-label={shown ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
        aria-pressed={shown}
        onClick={() => setShown(!shown)}
        className={cx('tap relative -ml-[12px] w-[44px] h-[44px] shrink-0 grid place-items-center', shown ? 'text-icon-active' : tone)}
      >
        {shown ? <Art name="eye" className="relative" /> : <Icon d={eyeOff} />}
      </button>
    </>
  );
}

const rules: [string, (v: string) => boolean][] = [
  ['8 أحرف على الأقل', (v) => v.length >= 8],
  ['رقم واحد على الأقل', (v) => /\d/.test(v)],
  ['حرف كبير وحرف صغير', (v) => /[a-z]/.test(v) && /[A-Z]/.test(v)],
];

/** كلمة مرور جديدة مع تأكيدها، والشروط تتحدث مع الكتابة */
export function useNewPassword() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const same = first === second;
  const ok = same && rules.every(([, test]) => test(first));
  const box = (label: string, value: string, set: (v: string) => void, bad: boolean, placeholder: string) => (
    <div className="relative w-full shrink-0 flex flex-col gap-[8px]">
      <p className="text-right text-[14px] font-semibold leading-[20px] text-text-primary">{label}</p>
      <div
        className={cx(
          'relative w-full min-h-[56px] flex gap-[10px] items-center px-[16px] bg-surface-elevated rounded-[16px] outline-solid focus-within:outline-[2px] focus-within:-outline-offset-[2px]',
          bad
            ? 'outline-[2px] -outline-offset-[2px] outline-status-alert'
            : 'outline-[1px] -outline-offset-[1px] outline-border-default focus-within:outline-border-focus',
        )}
      >
        <SecretField label={label} value={value} onText={set} placeholder={placeholder} />
      </div>
    </div>
  );
  const fields = (firstLabel: string) => (
    <>
      {box(firstLabel, first, setFirst, false, `أدخل ${firstLabel}`)}
      {box('تأكيد كلمة المرور', second, setSecond, !same && second.length > 0, 'أعد كتابة كلمة المرور')}
      <div aria-live="polite" className="relative w-full shrink-0 flex flex-col gap-[10px] items-start pb-[14px] pr-[4px]">
        {rules.map(([label, test]) => (
          <p
            key={label}
            className={cx(
              'flex gap-[8px] items-center text-[12px] font-medium leading-[16px]',
              test(first) ? 'text-text-success' : 'text-text-secondary',
            )}
          >
            <span className="w-[18px] h-[18px] grid place-items-center">
              {test(first) ? (
                <Art name="check-18" className="relative" />
              ) : (
                <span className="w-[6px] h-[6px] bg-border-strong rounded-full" />
              )}
            </span>
            {label}
          </p>
        ))}
        {!same && second.length > 0 && (
          <p className="text-right text-[12px] font-medium leading-[16px] text-text-error">كلمتا المرور غير متطابقتين.</p>
        )}
      </div>
    </>
  );
  return { ok, fields };
}
