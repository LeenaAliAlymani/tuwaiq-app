import { toggleFavorite, useIsFavorite } from '../app/activity';
import { call, go, set, type Action } from '../lib/actions';
import { cx } from '../lib/cx';
import { useVar } from '../lib/store';
import { Art } from './Art';
import { img } from './images';
import { Tap } from './Tap';

export interface Activity {
  id: string;
  photo: string;
  kind: string;
  tone: 'camp' | 'program' | 'meet';
  title: string;
  en?: string;
  meta: string;
  audience: string;
  date: string;
  /** التسجيل قرب يقفل: الحالة والموعد بلون التنبيه */
  closing?: boolean;
  /** انتهى التسجيل */
  closed?: boolean;
  /** معرض أو فعالية: لها صفحة تفاصيل خاصة */
  expo?: boolean;
  soon?: boolean;
}

const toneClass = { camp: 'bg-type-camp', program: 'bg-type-program', meet: 'bg-type-meet' };

/** بطاقة نشاط: الصورة والنوع والاسم والفئة وموعد البداية (إضافة / Activity Card) */
export function ActivityCard({
  item,
  on,
  onFavorite,
  className,
}: {
  item: Activity;
  on: Action[];
  /** للزائر: يفتح طلب تسجيل الدخول بدل الحفظ */
  onFavorite?: Action[];
  className?: string;
}) {
  const signed = useVar('user/home') !== 'guest';
  const liked = useIsFavorite(item.id);
  const stay = on.filter((a) => a.type !== 'go');
  const open = item.expo
    ? [set('expo/current', item.id), ...stay, go('15b-shared-exhibition-details', 'forward')]
    : [set('activity/current', item.id), ...(item.closed ? [...stay, go('13b-visitor-activitydetails-closed', 'forward')] : on)];
  return (
    <Tap
      className={cx(
        'relative shrink-0 min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden',
        className,
      )}
      style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
      on={open}
    >
      <div className="relative w-full h-[124px] shrink-0" style={{ background: `url(${img(item.photo)}) center / cover no-repeat` }} />
      <div className="relative w-full grow shrink-0 flex flex-col gap-[10px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px]">
        <div className={cx('shrink-0 h-[24px] flex items-center pr-[12px] pl-[12px] rounded-full', toneClass[item.tone])}>
          <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">{item.kind}</p>
        </div>
        <div className="w-full shrink-0">
          <p className="w-full text-right text-[16px] font-semibold leading-[24px] text-text-primary">{item.title}</p>
          <p className="w-full min-h-[20px] text-right text-[14px] font-normal leading-[20px] text-text-secondary">{item.en}</p>
        </div>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{item.meta}</p>
        <div className="w-full shrink-0 flex gap-[8px] items-center">
          <Art name="users-16" className="relative text-icon-default" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">الفئة: {item.audience}</p>
        </div>
        <div className="w-full mt-auto h-[1px] shrink-0 bg-border-default" />
        <div className="w-full shrink-0 flex gap-[8px] items-center">
          <p
            className={cx(
              'flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px]',
              item.closing ? 'text-text-warning' : 'text-text-primary',
            )}
          >
            {item.date}
          </p>
          <div
            className={cx(
              'shrink-0 h-[24px] flex items-center pr-[10px] pl-[10px] rounded-full',
              item.closed
                ? 'bg-surface-disabled text-text-primary'
                : item.closing
                  ? 'bg-surface-warning text-text-warning'
                  : 'bg-surface-success text-text-success',
            )}
          >
            <p className="whitespace-nowrap text-[12px] font-medium leading-[16px]">
              {item.soon ? 'قريبًا' : item.closed ? 'مغلق' : item.closing ? 'يُغلق التسجيل قريبًا' : 'متاح التسجيل'}
            </p>
          </div>
        </div>
      </div>
      <Tap
        className="absolute left-[12px] w-[44px] top-[12px] h-[44px] bg-surface-sheet rounded-full"
        on={onFavorite && !signed ? onFavorite : [call(() => toggleFavorite(item.id))]}
        label={liked ? 'إزالة من المفضلة' : 'المفضلة'}
      >
        <Art name={liked ? 'shape-15' : 'shape-13'} className={cx('absolute left-[12px] top-[13.98px]', liked && 'text-status-alert')} />
      </Tap>
    </Tap>
  );
}

/** صف بطاقات الأنشطة بالسحب الأفقي */
export function ActivityRail({ items, on, onFavorite }: { items: Activity[]; on: Action[]; onFavorite?: Action[] }) {
  return (
    <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[12px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
      {items.map((item) => (
        <ActivityCard key={item.id} item={item} on={on} onFavorite={onFavorite} className="w-[300px]" />
      ))}
    </div>
  );
}
