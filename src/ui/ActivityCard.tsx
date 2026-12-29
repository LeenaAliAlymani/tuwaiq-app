import { Favorite } from '../design-system/components';
import { change, type Action } from '../lib/actions';
import { cx } from '../lib/cx';
import { useVar } from '../lib/store';
import { Art } from './Art';
import { img } from './images';
import { Swap } from './Swap';
import { Tap } from './Tap';

export interface Activity {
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
  /** المفضلة مفعّلة من البداية */
  saved?: boolean;
}

const toneClass = { camp: 'bg-type-camp', program: 'bg-type-program', meet: 'bg-type-meet' };

/** بطاقة نشاط: الصورة والنوع والاسم والفئة وموعد البداية (إضافة / Activity Card) */
export function ActivityCard({
  id,
  item,
  on,
  onFavorite,
  className,
}: {
  id: string;
  item: Activity;
  on: Action[];
  /** للزائر: يفتح طلب تسجيل الدخول بدل الحفظ */
  onFavorite?: Action[];
  className?: string;
}) {
  const heart = 'absolute left-[12px] w-[44px] top-[12px] h-[44px]';
  const signed = useVar('user/signed');
  const next = [change('favorite', item.saved ? 'State=Off' : 'State=On')];
  return (
    <Tap
      className={cx(
        'relative shrink-0 min-h-[364px] flex flex-col items-start bg-surface-sheet rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden',
        className,
      )}
      style={{ boxShadow: '0px 2px 8px 0px var(--shadow-brand-6)' }}
      on={on}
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
              item.closing ? 'bg-surface-warning text-text-warning' : 'bg-surface-success text-text-success',
            )}
          >
            <p className="whitespace-nowrap text-[12px] font-medium leading-[16px]">
              {item.closing ? 'يُغلق التسجيل قريبًا' : 'متاح التسجيل'}
            </p>
          </div>
        </div>
      </div>
      {onFavorite && !signed ? (
        <Favorite v="off" className={heart} a={[onFavorite]} />
      ) : (
        <Swap id={id} set="favorite" init={item.saved ? 'State=On' : 'State=Off'} className={heart} on={next}>
          <Tap className={cx(heart, 'bg-surface-sheet rounded-full')} on={next} label="المفضلة">
            <Art
              name={item.saved ? 'shape-15' : 'shape-13'}
              className={cx('absolute left-[12px] top-[13.98px]', item.saved && 'text-status-alert')}
            />
          </Tap>
        </Swap>
      )}
    </Tap>
  );
}

/** صف بطاقات الأنشطة بالسحب الأفقي */
export function ActivityRail({ id, items, on, onFavorite }: { id: string; items: Activity[]; on: Action[]; onFavorite?: Action[] }) {
  return (
    <div className="relative w-full shrink-0 flex gap-[12px] items-start pt-[4px] pb-[12px] pr-[20px] pl-[20px] overflow-x-auto overflow-y-hidden scrollbar-none snap-x">
      {items.map((item, i) => (
        <ActivityCard key={item.title + i} id={`${id}/${i}`} item={item} on={on} onFavorite={onFavorite} className="w-[300px]" />
      ))}
    </div>
  );
}
