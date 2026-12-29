import { useState } from 'react';
import { say } from '../app/people';
import { Avatar, Button, Input, StatusTag } from '../design-system/components';
import { call, go, open, set } from '../lib/actions';
import { cx } from '../lib/cx';
import { getState, setVar, useStore, useVar } from '../lib/store';
import { ChipPick, field, useField } from './Form';
import { Tap } from './Tap';

const card = 'bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default';
interface Work {
  name: string;
  sent: string;
  file: string;
  note?: string;
}
/** تسليمات المشروع 3 */
const waiting: Work[] = [
  { name: 'خالد الدوسري', sent: 'سُلّم اليوم، 8:40 ص', file: 'النموذج الأولي - خالد.pdf' },
  { name: 'سارة الحربي', sent: 'سُلّم أمس، 10:15 م', file: 'النموذج الأولي - سارة.pdf' },
  { name: 'ناصر الغامدي', sent: 'سُلّم أمس، 6:02 م', file: 'النموذج الأولي - ناصر.pdf' },
  {
    name: 'شهد العتيبي',
    sent: 'سُلّم أمس، 5:30 م',
    file: 'النموذج الأولي - شهد.pdf',
    note: 'رحلة واضحة ومكتملة، انتبهي لتباين النصوص.',
  },
];
const graded = [
  { name: 'هند المطيري', sent: 'سُلّم الأحد، 5:20 م', grade: '94' },
  { name: 'عمر السبيعي', sent: 'سُلّم السبت، 9:05 م', grade: '88' },
];
const key = (name: string) => `grade|${name}`;
const example = (name: string) => (name === 'شهد العتيبي' ? '94' : '');
const gradeOf = (name: string) => field(key(name), example(name));
const valid = (g: string) => /^\d+$/.test(g) && +g <= 100;
const donePublished = (v: unknown) =>
  String(v || '')
    .split('|')
    .filter(Boolean);

/** الدرجات المكتوبة الآن تنتقل إلى «تم التقييم» */
export function publishGrades() {
  const before = donePublished(getState().vars['grading/published']);
  const now = waiting.filter((w) => !before.includes(w.name) && valid(gradeOf(w.name))).map((w) => w.name);
  setVar('grading/published', [...before, ...now].join('|'));
}
const wrongGrade = [
  set('toast/title', 'راجع الدرجات'),
  set('toast/body', 'الدرجة رقم من 0 إلى 100، ولازم تقيّم متدربًا واحدًا على الأقل.'),
  open('00d-shared-toastoverlay-warning', 'fade'),
];

export function GradingHead() {
  const n = graded.length + donePublished(useVar('grading/published')).length;
  return (
    <div className="relative w-full shrink-0 flex flex-col gap-[8px]">
      <div className="flex gap-[8px] items-center">
        <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">قيّمت {n} من 12</p>
        <p className="whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">20 متدربًا</p>
      </div>
      <div className="relative w-full h-[8px] rounded-full bg-surface-motif overflow-hidden">
        <div className="absolute inset-y-0 right-0 rounded-full bg-action-primary" style={{ width: `${(n / 12) * 100}%` }} />
      </div>
    </div>
  );
}

function Row({ name, sent, value, on }: { name: string; sent: string; value: string; on?: () => void }) {
  return (
    <Tap className={cx('relative w-full shrink-0 flex gap-[12px] items-center p-[10px_12px]', card)} on={on && [call(on)]}>
      <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={[name[0]]} />
      <div className="flex-1 min-w-0">
        <p className="text-right text-[16px] font-semibold leading-[24px] text-text-primary">{say(name)}</p>
        <p className="text-right text-[14px] font-normal leading-[20px] text-text-secondary">{sent}</p>
      </div>
      <span
        className={cx(
          'w-[80px] shrink-0 min-h-[44px] grid place-items-center rounded-[12px] text-[16px] font-semibold leading-[24px]',
          value
            ? 'bg-surface-success text-text-success'
            : 'bg-surface-sheet text-text-secondary outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
        )}
      >
        {value || 'من 100'}
      </span>
    </Tap>
  );
}

/** قائمة الانتظار: اضغط أي متدرب لفتح بطاقة تقييمه */
export function WaitingList() {
  const published = donePublished(useVar('grading/published'));
  const fields = useStore((s) => s.fields);
  const list = waiting.filter((w) => !published.includes(w.name));
  const [active, setActive] = useState('شهد العتيبي');
  const current = list.find((w) => w.name === active) ?? list[0];
  if (!current)
    return (
      <p className="w-full py-[40px] text-center text-[16px] font-normal leading-[24px] text-text-secondary">
        قيّمت كل التسليمات. إذا وصل تسليم جديد يطلع لك هنا.
      </p>
    );
  const typed = fields[key(current.name)] ?? example(current.name);
  return (
    <div className="relative w-full shrink-0 flex flex-col gap-[8px]">
      {list.map((w) =>
        w.name === current.name ? (
          <div key={w.name} className={cx('relative w-full shrink-0 flex flex-col gap-[12px] p-[16px]', card)}>
            <div className="flex gap-[12px] items-center">
              <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={[w.name[0]]} />
              <div className="flex-1 min-w-0">
                <p className="text-right text-[16px] font-semibold leading-[24px] text-text-primary">{say(w.name)}</p>
                <p className="truncate text-right text-[14px] font-normal leading-[20px] text-text-secondary">{say(w.file)}</p>
              </div>
              <Button
                v="soft-default-compact"
                className="relative w-[72px] shrink-0 min-h-[44px]"
                t={['فتح']}
                a={[
                  [set('toast/title', 'نفتح لك الملف'), set('toast/body', 'تلقاه في صفحة جديدة.'), open('00c-shared-toastoverlay', 'fade')],
                ]}
              />
            </div>
            <Input
              key={`g${w.name}`}
              v="focused"
              className="relative w-full shrink-0"
              t={['الدرجة من 100', key(w.name), example(w.name), 'الدرجة من 100']}
            />
            {typed && !valid(typed) && (
              <p role="alert" className="text-right text-[14px] leading-[20px] text-text-error">
                اكتب رقمًا من 0 إلى 100.
              </p>
            )}
            <Input
              key={`n${w.name}`}
              v="filled"
              className="relative w-full shrink-0"
              t={['ملاحظة للمتدرب', `note|${w.name}`, w.note ?? '', 'ملاحظة للمتدرب']}
            />
          </div>
        ) : (
          <Row
            key={w.name}
            name={w.name}
            sent={w.sent}
            value={valid(fields[key(w.name)] ?? example(w.name)) ? (fields[key(w.name)] ?? example(w.name)) : ''}
            on={() => setActive(w.name)}
          />
        ),
      )}
    </div>
  );
}
export const tryPublish = () => [
  call(() => {
    const done = donePublished(getState().vars['grading/published']);
    const list = waiting.filter((w) => !done.includes(w.name)).map((w) => gradeOf(w.name));
    setVar('grading/ready', list.some(valid) && list.every((g) => !g || valid(g)));
  }),
  {
    type: 'when' as const,
    branches: [
      [{ op: 'ref', args: ['grading/ready'] }, [go('54d-trainer-grading-publishconfirm', 'fade')]],
      [true, wrongGrade],
    ] as [import('../lib/actions').Expr, import('../lib/actions').Action[]][],
  },
];

export function GradedList() {
  const published = donePublished(useVar('grading/published'));
  return (
    <div className="relative w-full shrink-0 flex flex-col gap-[8px]">
      {waiting
        .filter((w) => published.includes(w.name))
        .map((w) => (
          <Row key={w.name} name={w.name} sent={w.sent} value={gradeOf(w.name)} />
        ))}
      {graded.map((g) => (
        <Row key={g.name} name={g.name} sent={g.sent} value={g.grade} />
      ))}
    </div>
  );
}

/* ───── البحث عن متدرب ───── */
const trainees = [
  { name: 'شهد العتيبي', id: '1098765342', text: 'غياب 3%، تقدم 80%', tag: 'حاضرة', tone: 'success' },
  { name: 'ريم خالد', id: '1087654342', text: 'غياب 2%، تقدم 58%', tag: 'حاضرة', tone: 'success' },
  { name: 'سلمان فهد', id: '1076543342', text: 'غياب 11%، تقدم 33%', tag: 'غائب', tone: 'error' },
  { name: 'نواف سعد', id: '1065432342', text: 'غياب 6%، تقدم 46%', tag: 'متأخر', tone: 'warning' },
  { name: 'لطيفة عمر', id: '1054321342', text: 'غياب 9%، تقدم 41%', tag: 'غائبة', tone: 'error' },
];
const filters: Record<string, (t: (typeof trainees)[number]) => boolean> = {
  الكل: () => true,
  الغائبون: (t) => t.tone === 'error',
  'متأخرون في المهام': (t) => t.tone === 'warning' || t.tone === 'error',
};
export function TraineeResults() {
  const q = useField('search|trainee').trim();
  const kind = useField('52|حالة', 'الكل');
  const list = trainees.filter((t) => filters[kind](t) && (!q || say(t.name).includes(q) || t.id.includes(q.replace(/\D/g, '') || '—')));
  return (
    <>
      <ChipPick id="52|حالة" options={Object.keys(filters)} rail />
      <div className="relative w-full shrink-0 flex flex-col gap-[8px]">
        {list.map((t) => (
          <Tap
            key={t.name}
            className={cx('relative w-full shrink-0 flex gap-[12px] items-center p-[10px_12px]', card)}
            on={[go('51-trainer-traineerecord-default', 'forward')]}
          >
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={[t.name[0]]} />
            <div className="flex-1 min-w-0">
              <p className="text-right text-[16px] font-semibold leading-[24px] text-text-primary">{say(t.name)}</p>
              <p className="text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t.text}</p>
            </div>
            <StatusTag v={t.tone} className="relative shrink-0 h-[24px]" t={[t.tag]} />
          </Tap>
        ))}
        {!list.length && (
          <p className="w-full py-[32px] text-center text-[16px] leading-[24px] text-text-secondary">
            ما لقينا متدربًا بهذا الاسم أو الرقم. تأكد من الكتابة وجرّب مرة ثانية.
          </p>
        )}
      </div>
    </>
  );
}
