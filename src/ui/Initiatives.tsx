import { useActivityKinds, useInitiatives } from '../app/initiatives';
import { go, open, set } from '../lib/actions';
import { cx } from '../lib/cx';
import { setField, useVar } from '../lib/store';
import type { Initiative } from '../data/initiatives';
import { useField } from './Form';
import { Art } from './Art';
import { ChipRail } from './Chips';
import { Tap } from './Tap';

const tone = {
  منضم: 'bg-surface-success text-text-success',
  مرشّح: 'bg-surface-success text-text-success',
  مسجّل: 'bg-type-camp text-theme-blue-text',
  مستبعد: 'bg-surface-error text-text-error',
};
const action =
  'rounded-[10px] min-h-[44px] flex gap-[8px] justify-center items-center px-[14px] text-[14px] font-semibold leading-[20px] text-text-action';

function Card({ item }: { item: Initiative }) {
  const rated = useVar('rated/' + item.title) === true;
  const facts = [
    ['الفئة', 'كبار'],
    ['المدة', item.length],
    ['المكان', item.place ?? 'غير محدد'],
    ['التسجيل', item.date],
  ];
  const isCamp = item.kind === 'معسكر' && item.status === 'منضم';
  return (
    <article className="relative w-full shrink-0 card-cell flex flex-col gap-[14px] p-[14px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
      <div className="w-full flex gap-[12px] items-start">
        <Art name="logo-mark-48" className="relative" />
        <div className="flex-1 min-w-0 flex flex-col gap-[2px]">
          <p className="w-full text-right text-[16px] font-semibold leading-[24px] text-text-primary">{item.title}</p>
          <div className="w-full flex justify-between items-center">
            <p className="text-[14px] font-normal leading-[20px] text-text-secondary">{item.kind}</p>
            <p className={cx('py-[4px] px-[12px] rounded-full text-[12px] font-medium leading-[16px]', tone[item.status])}>{item.status}</p>
          </div>
        </div>
      </div>
      <dl className="w-full grid grid-cols-[repeat(4,auto)] justify-between gap-[8px]">
        {facts.map(([k, v]) => (
          <div key={k} className="min-w-0">
            <dt className="text-right text-[12px] font-medium leading-[16px] text-text-secondary">{k}</dt>
            <dd className="text-right text-[14px] font-normal leading-[20px] text-text-primary">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="w-full mt-auto flex gap-[8px]">
        {item.status === 'منضم' && (
          <Tap
            className={cx(
              action,
              'relative flex-1 min-w-0 bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
            )}
            on={[
              set('initiative/title', item.title),
              go(rated ? '63g2-profile-initiative-rated' : '63g-profile-initiative-rate', 'forward'),
            ]}
          >
            <Art name={rated ? 'check-20' : 'requests-18'} className="relative" />
            {rated ? 'قيّمتها' : 'تقييم'}
          </Tap>
        )}
        {item.status === 'مرشّح' && (
          <Tap className={cx(action, 'relative bg-art-sky')} on={[go('20-applicant-tracker-nominated', 'forward')]}>
            متابعة الطلب
            <Art name="arrow-left" className="relative" />
          </Tap>
        )}
        {item.status !== 'مرشّح' && (
          <Tap
            className={cx(action, 'relative bg-art-sky whitespace-nowrap', item.status !== 'منضم' && 'flex-1')}
            on={
              isCamp
                ? [set('nav/camp-from', 'initiatives'), go('28-trainee-bootcamp-overview', 'forward')]
                : [
                    set('initiative/title', item.title),
                    set('initiative/type', item.kind),
                    set('initiative/status', item.status),
                    set('initiative/duration', item.length),
                    set('initiative/date', item.date),
                    set('initiative/note', item.note),
                    open('sheet-63f2-profile-initiative-details', 'sheet'),
                  ]
            }
          >
            المزيد من التفاصيل
            <Art name="arrow-left" className="relative" />
          </Tap>
        )}
      </div>
    </article>
  );
}

/** قائمة المبادرات مع التصفية حسب النوع */
export function Initiatives() {
  const all = useInitiatives();
  const { labels, kind, label } = useActivityKinds();
  const list = all.filter((i) => !kind || i.kind === kind);
  return (
    <>
      <ChipRail options={labels} value={label} onPick={(v) => setField('63f|نوع', v)} />
      {list.map((i) => (
        <Card key={i.title} item={i} />
      ))}
      {!list.length && (
        <div className="wide-row w-full shrink-0 flex flex-col gap-[16px] items-center pt-[40px] text-center">
          <Art name="search-20" className="relative text-icon-default" />
          <p className="text-[16px] font-semibold leading-[24px] text-text-primary">
            {kind ? `ما عندك ${label} حتى الآن` : 'ما عندك مبادرات حتى الآن'}
          </p>
          <Tap className={cx(action, 'relative bg-art-sky')} on={[go('10-visitor-activities-all', 'fade')]}>
            اكتشف الأنشطة
          </Tap>
        </div>
      )}
    </>
  );
}

/** سؤال تقييم من 1 إلى 5، والضغط على نفس الرقم يلغيه */
export function RatingQuestion({ id, text }: { id: string; text: string }) {
  const value = useField(id);
  return (
    <fieldset className="relative w-full shrink-0 min-w-0 flex flex-col gap-[12px] p-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
      <legend className="contents">
        <span className="w-full text-right text-[16px] font-semibold leading-[24px] text-text-primary">{text}</span>
      </legend>
      <div className="w-full flex justify-between items-start">
        {['1', '2', '3', '4', '5'].map((n) => (
          <div key={n} className="w-[56px] flex flex-col gap-[4px] items-center">
            <button
              type="button"
              aria-pressed={value === n}
              aria-label={`${n} من 5`}
              onClick={() => setField(id, value === n ? '' : n)}
              className={cx(
                'tap w-[44px] h-[44px] rounded-full font-plex text-[16px] font-semibold outline-[1px] outline-solid -outline-offset-[1px]',
                value === n
                  ? 'bg-action-primary text-text-on-action outline-action-primary'
                  : 'bg-surface-sheet text-text-primary outline-border-strong',
              )}
            >
              {n}
            </button>
            {(n === '1' || n === '5') && (
              <span className="whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
                {n === '1' ? 'غير راضي' : 'راضي جدًا'}
              </span>
            )}
          </div>
        ))}
      </div>
    </fieldset>
  );
}
