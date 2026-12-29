import { search, type Found } from '../app/discover';
import { FieldApps, FieldCyber, FieldData, FieldExecutive, StatusTag } from '../design-system/components';
import { findActivity } from '../data/catalog';
import { findExpo } from '../data/expos';
import { go, set } from '../lib/actions';
import { NothingFound } from './Results';
import { setQuery } from './SearchBox';
import { Tap } from './Tap';
import { img } from './images';

export const searchKinds = ['الكل', 'معسكر', 'برنامج', 'فعالية'];
const covers: Record<string, typeof FieldData> = {
  'علم البيانات والذكاء الاصطناعي': FieldData,
  'الأمن السيبراني': FieldCyber,
  'تطوير البرمجيات والتطبيقات': FieldApps,
  'البرامج التنفيذية': FieldExecutive,
};

function Thumb({ item }: { item: Found }) {
  const Cover = covers[item.field];
  if (Cover) return <Cover v="default" className="relative w-[84px] shrink-0 h-[84px]" />;
  return (
    <div
      className="w-[84px] h-[84px] shrink-0 rounded-[12px]"
      style={{ background: `url(${img(findExpo(item.id).photo)}) center / cover no-repeat` }}
    />
  );
}

/** نتائج البحث الفعلية من الأنشطة والمعارض */
export function SearchResults({ q, kind }: { q: string; kind: string }) {
  const found = search(q, kind);
  if (!found.length) return <NothingFound text="جرّب كلمة ثانية، أو فعّل التنبيه ليصلك أي نشاط مشابه." clear={() => setQuery('')} />;
  return (
    <div className="relative w-full shrink-0 flex flex-col gap-[12px]">
      <p aria-live="polite" className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">
        {found.length === 1
          ? 'نتيجة واحدة'
          : found.length === 2
            ? 'نتيجتان'
            : found.length <= 10
              ? `${found.length} نتائج`
              : `${found.length} نتيجة`}
      </p>
      {found.map((r) => (
        <Tap
          key={r.id}
          className="relative w-full min-h-[110px] shrink-0 flex gap-[12px] items-center p-[12px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          on={[
            set('nav/details-from', 'search'),
            set(r.expo ? 'expo/current' : 'activity/current', r.id),
            go(
              r.expo
                ? '15b-shared-exhibition-details'
                : findActivity(r.id).closed
                  ? '13b-visitor-activitydetails-closed'
                  : '13-visitor-activitydetails-open',
              'forward',
            ),
          ]}
        >
          <Thumb item={r} />
          <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
            <StatusTag v="brand" className="relative h-[24px] shrink-0" t={[r.kind]} />
            <p className="w-full line-clamp-2 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{r.title}</p>
            <p className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">{r.meta}</p>
          </div>
        </Tap>
      ))}
    </div>
  );
}
