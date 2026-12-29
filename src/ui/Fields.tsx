import { useState } from 'react';
import { goTo } from '../app/navigation';
import { selectOptions } from '../data/options';
import { cx } from '../lib/cx';
import { setField, useStore } from '../lib/store';
import { Art } from './Art';

interface Props {
  id: string;
  label: string;
  value?: string;
  placeholder?: string;
  className?: string;
  multiline?: boolean;
  search?: boolean;
  autoFocus?: boolean;
  locked?: boolean;
}

const isSecret = (l: string) => l.includes('كلمة المرور') || /password/i.test(l);
const isDate = (l: string, v: string) => /تاريخ|يوم الغياب/.test(l) && /\d/.test(v);
const ltr = (s: string) => /^[\d\s+@.:/\w-]+$/.test(s);
const known = ['الأمن', 'أمن', 'سيبراني', 'سيف', 'معرض', 'برنامج', 'معسكر'];

/** حقل إدخال حقيقي بمظهر التصميم. يحفظ ما يُكتب على الجهاز، عدا كلمات المرور */
export function TextField(p: Props) {
  const { id, label, value = '', placeholder, className, multiline, search, autoFocus, locked } = p;
  const saved = useStore((s) => s.fields[id]);
  const [secretText, setSecretText] = useState<string>();
  if (!locked && isDate(label, value)) return <DateField {...p} />;
  const secret = isSecret(label);
  const text = (secret ? secretText : saved) ?? value.replace(/\|$/, '').trim();
  const props = {
    value: text,
    placeholder,
    readOnly: locked,
    autoFocus,
    'aria-label': label || placeholder || 'حقل',
    onChange: (e: { target: { value: string } }) => (secret ? setSecretText(e.target.value) : setField(id, e.target.value)),
    onClick: (e: { stopPropagation(): void }) => e.stopPropagation(),
    className: cx('field placeholder:text-text-secondary', locked ? 'text-text-secondary' : 'text-text-primary', className),
    dir: 'auto' as const,
    autoComplete: 'off',
  };
  if (multiline) return <textarea {...props} rows={3} />;
  return (
    <input
      {...props}
      type={secret ? 'password' : 'text'}
      autoComplete={secret ? 'new-password' : 'off'}
      inputMode={/جوال|هوية|mobile|الدرجة/i.test(label) ? 'numeric' : /بريد|email/i.test(label) ? 'email' : undefined}
      enterKeyHint={search ? 'search' : 'done'}
      dir={text && ltr(text) ? 'ltr' : 'auto'}
      onKeyDown={(e) => {
        if (e.key !== 'Enter') return;
        e.currentTarget.blur();
        if (!search || !text.trim()) return;
        if (id.endsWith('trainee')) goTo('52c-trainer-search-results', 'none');
        else goTo(known.some((k) => text.includes(k)) ? '10d-shared-search-results' : '12-visitor-activities-noresults', 'none');
      }}
    />
  );
}

export function ClearField({ id, icon, className }: { id: string; icon: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label="مسح"
      className={cx('tap', className)}
      onClick={(e) => {
        e.stopPropagation();
        setField(id, '');
      }}
    >
      <Art name={icon} />
    </button>
  );
}

/** قائمة اختيار بمنتقي iOS الأصلي */
export function SelectField({ id, label, value = '', className }: Props) {
  const saved = useStore((s) => s.fields[id]) ?? value;
  return (
    <span className={cx('relative block flex-1 min-w-0 text-text-primary', className)}>
      {saved}
      <select
        aria-label={label}
        value={saved}
        onChange={(e) => setField(id, e.target.value)}
        className="absolute -inset-y-3 -inset-x-10 w-[calc(100%+80px)] opacity-0 text-[16px]"
      >
        {[...new Set([value, ...(selectOptions[label] ?? [])])].map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </span>
  );
}

const pretty = (iso: string, withYear: boolean) =>
  new Intl.DateTimeFormat(
    'ar-SA-u-ca-gregory-nu-latn',
    withYear ? { day: 'numeric', month: 'long', year: 'numeric' } : { weekday: 'long', day: 'numeric', month: 'long' },
  )
    .format(new Date(`${iso}T12:00:00`))
    .replace('،', '');

/** حقل تاريخ بمنتقي iOS الأصلي، ويعرض التاريخ بالعربي */
function DateField({ id, label, value = '', className }: Props) {
  const saved = useStore((s) => s.fields[id]) ?? value;
  return (
    <span className={cx('relative block flex-1 min-w-0 text-text-primary', className)}>
      {saved}
      <input
        type="date"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => e.target.value && setField(id, pretty(e.target.value, /\d{4}/.test(value)))}
        className="absolute -inset-y-3 -inset-x-10 w-[calc(100%+80px)] opacity-0 text-[16px]"
      />
    </span>
  );
}
