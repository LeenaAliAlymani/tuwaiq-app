/** 10c-Shared-Search-Default — Figma 619:28404 */
import { useRecent } from '../app/discover';
import { setVar, useVar } from '../lib/store';
import { ChipRail } from '../ui/Chips';
import { SearchBox, openResults, useQuery } from '../ui/SearchBox';
import { SearchResults, searchKinds } from '../ui/SearchResults';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { call, go, ref, when, eq } from '../lib/actions';
import { FieldApps, FieldExecutive, FieldCyber, FieldData, ListRow, TopBar } from '../design-system/components';

const areas = [
  [FieldCyber, 'الأمن السيبراني'],
  [FieldApps, 'تطوير البرمجيات'],
  [FieldData, 'الذكاء الاصطناعي'],
  [FieldExecutive, 'البرامج التنفيذية'],
] as const;

export default function Screen10cSharedSearchDefault() {
  const q = useQuery();
  const kind = String(useVar('search/kind'));
  const recent = useRecent();
  return (
    <Screen name="10c-shared-search-default" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['البحث']}
        a={[
          [
            when([eq(ref('nav/search-from'), 'discover'), [go('10-visitor-activities-all', 'back')]], [true, []]),
            when([eq(ref('nav/search-from'), 'parent'), [go('44-shared-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/search-from'), 'personal'), [go('09c-visitor-home-personalized', 'back')]], [true, []]),
            when([eq(ref('nav/search-from'), 'guest'), [go('09-guest-home', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <SearchBox focus />
        <ChipRail options={searchKinds} value={kind} onPick={(v) => setVar('search/kind', v)} />
        {q.trim() ? (
          <SearchResults q={q} kind={kind} />
        ) : (
          <>
            <div className="relative w-full shrink-0 flex flex-col items-end">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">بحثت عنه قبل</p>
              {recent.map((r) => (
                <ListRow key={r} v="chevron" className="relative w-full shrink-0" t={[r]} a={[[call(() => openResults(r))]]} />
              ))}
            </div>
            <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تصفّح حسب المجال</p>
              <div className="relative w-full grid grid-cols-2 gap-[12px]">
                {areas.map(([Cover, label]) => (
                  <Tap
                    key={label}
                    className="relative min-w-0 flex flex-col pt-[12px] pb-[4px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                    on={[call(() => openResults(label))]}
                  >
                    <Cover v="default" className="relative w-full h-[64px] shrink-0" />
                    <p className="w-full p-[10px_12px] text-right text-[14px] font-semibold leading-[20px] text-text-primary">{label}</p>
                  </Tap>
                ))}
              </div>
            </div>
          </>
        )}
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
