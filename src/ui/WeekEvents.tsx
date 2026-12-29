import type { Action } from '../lib/actions';
import { cx } from '../lib/cx';
import { img } from './images';
import { Tap } from './Tap';

export type EventKind = 'featured' | 'meet' | 'expo' | 'event' | 'news';

export const weekEvents: {
  kind: EventKind;
  tag: string;
  title: string;
  when: string;
  box: string;
  tagBox: string;
  text: string;
  sub: string;
  dots: string;
}[] = [
  {
    kind: 'meet',
    tag: 'لقاء',
    title: 'لقاء خريجي الأمن السيبراني',
    when: 'الخميس · 7:00 م · المسرح',
    box: 'bg-surface-brand-strong',
    tagBox: 'bg-surface-motif-on-brand text-text-on-action',
    text: 'text-text-on-action',
    sub: 'text-text-on-brand-muted',
    dots: 'bg-surface-motif-on-brand',
  },
  {
    kind: 'expo',
    tag: 'معرض',
    title: 'معرض مشاريع الخريجين',
    when: 'الأحد · 4:00 م · بهو المقر الرئيسي',
    box: 'bg-theme-teal-soft',
    tagBox: 'bg-surface-card text-theme-teal-text',
    text: 'text-theme-teal-text',
    sub: 'text-text-secondary',
    dots: 'bg-surface-card',
  },
  {
    kind: 'event',
    tag: 'فعالية',
    title: 'ورشة مفتوحة: مقدمة في النمذجة',
    when: 'الثلاثاء · 10:00 ص · القاعة 2',
    box: 'bg-theme-blue-soft',
    tagBox: 'bg-surface-card text-theme-blue-text',
    text: 'text-theme-blue-text',
    sub: 'text-text-secondary',
    dots: 'bg-surface-card',
  },
  {
    kind: 'news',
    tag: 'إعلان',
    title: 'تغيّر مكان ورشة اليوم',
    when: 'انتقلت الورشة إلى القاعة 5 بدلًا من القاعة 3',
    box: 'bg-theme-rose-soft',
    tagBox: 'bg-surface-card text-theme-rose-text',
    text: 'text-theme-rose-text',
    sub: 'text-text-secondary',
    dots: 'bg-surface-card',
  },
];

const stars = [
  { name: 'سارة', bg: 'bg-type-meet', pos: '99.61% 99.85%', tilt: -8 },
  { name: 'لمى', bg: 'bg-type-program', pos: '99.61% 0%', tilt: 8 },
  { name: 'لينا', bg: 'bg-type-camp', pos: '0% 99.85%', tilt: -8 },
];

/** بطاقة المتميزين في أهم أحداث الأسبوع */
export function FeaturedCard({ on, className }: { on: Action[]; className?: string }) {
  return (
    <Tap
      className={cx(
        'relative shrink-0 flex flex-col gap-[14px] items-start pt-[18px] pb-[18px] pr-[18px] pl-[18px] bg-surface-base rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden',
        className,
      )}
      on={on}
    >
      <div className="absolute left-[250px] w-[30px] top-[6px] h-[30px] bg-surface-brand-soft rounded-[4px]" />
      <div className="absolute left-[226px] w-[18px] top-[30px] h-[18px] bg-surface-brand-soft rounded-[4px]" />
      <div className="absolute left-[8px] w-[24px] top-[150px] h-[24px] bg-surface-brand-soft rounded-[4px]" />
      <div className="relative w-full shrink-0 flex justify-between items-end">
        <div className="shrink-0 flex flex-col items-start whitespace-nowrap text-text-action">
          <p className="text-[13px] font-medium leading-[20px]">طلاب المعسكرات</p>
          <p className="text-[24px] font-bold leading-[32px]">المتميزين</p>
        </div>
        <div className="shrink-0 pt-[4px] pb-[4px] pr-[12px] pl-[12px] bg-action-primary rounded-[10px]">
          <p className="whitespace-nowrap text-[12px] font-medium leading-[20px] text-text-on-action">20 - 24 ديسمبر</p>
        </div>
      </div>
      <div className="relative w-full shrink-0 flex gap-[8px] items-start pt-[14px]">
        {stars.map((s) => (
          <div
            key={s.name}
            className="relative flex-1 min-w-0 flex flex-col items-start pt-[24px] pb-[10px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary"
          >
            <p className="whitespace-nowrap text-[11px] font-normal leading-[16px] text-text-secondary">المصممة</p>
            <p className="whitespace-nowrap text-[15px] font-bold leading-[22px] text-text-primary">{s.name}</p>
            <div
              className={cx('absolute origin-top-left w-[36px] h-[36px] left-[36.67px] top-[-18px] rounded-[11px] overflow-hidden', s.bg)}
              style={{ transform: `rotate(${s.tilt}deg)` }}
            >
              <div
                className="absolute left-[1.5px] w-[33px] top-[3px] h-[33px]"
                style={{ background: `url(${img('girls-avatars')}) ${s.pos} / 204.08% 207.38% no-repeat` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Tap>
  );
}

/** بطاقة حدث واحد: لقاء أو معرض أو فعالية أو إعلان */
export function EventCard({ item, on, className }: { item: (typeof weekEvents)[number]; on?: Action[]; className?: string }) {
  return (
    <Tap
      className={cx(
        'relative shrink-0 flex flex-col gap-[8px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] rounded-[20px] overflow-hidden',
        item.box,
        className,
      )}
      on={on}
    >
      <div className={cx('absolute left-[22px] w-[22px] top-[22px] h-[22px] rounded-[4px] opacity-[0.8]', item.dots)} />
      <div className={cx('absolute left-[46px] w-[18px] top-[40px] h-[18px] rounded-[4px] opacity-[0.8]', item.dots)} />
      <div className={cx('absolute left-[24px] w-[26px] top-[62px] h-[26px] rounded-[4px] opacity-[0.8]', item.dots)} />
      <div className={cx('relative shrink-0 pt-[2px] pb-[2px] pr-[10px] pl-[10px] rounded-[6px]', item.tagBox)}>
        <p className="whitespace-nowrap text-[12px] font-medium leading-[20px]">{item.tag}</p>
      </div>
      <p className={cx('w-full shrink-0 relative text-right text-[18px] font-bold leading-[28px]', item.text)}>{item.title}</p>
      <div className="flex-1 min-h-[4px]" />
      <p className={cx('w-full shrink-0 relative text-right text-[14px] font-normal leading-[22px]', item.sub)}>{item.when}</p>
    </Tap>
  );
}

/** شرائح أهم أحداث الأسبوع في الرئيسيات */
export function EventsRail({ onFeatured, onEvent }: { onFeatured: Action[]; onEvent: Action[] }) {
  return (
    <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[8px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
      <FeaturedCard on={onFeatured} className="w-[296px] h-[200px]" />
      {weekEvents.map((e) => (
        <EventCard key={e.kind} item={e} on={onEvent} className="w-[296px] h-[200px]" />
      ))}
    </div>
  );
}
