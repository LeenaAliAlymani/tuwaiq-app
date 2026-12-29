/** 10d-Shared-Search-Results — Figma 619:28557 */
import { setVar, useVar } from '../lib/store';
import { ChipRail } from '../ui/Chips';
import { SearchBox, useQuery } from '../ui/SearchBox';
import { SearchResults, searchKinds } from '../ui/SearchResults';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go } from '../lib/actions';
import { TopBar } from '../design-system/components';

export default function Screen10dSharedSearchResults() {
  // فتح الصفحة مباشرة بدون كلمة بحث يعرض مثال النموذج
  const q = useQuery() || 'الذكاء الاصطناعي';
  const kind = String(useVar('search/kind'));
  return (
    <Screen name="10d-shared-search-results" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['البحث']} a={[[go('10c-shared-search-default', 'back')]]} />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <SearchBox />
        <ChipRail options={searchKinds} value={kind} onPick={(v) => setVar('search/kind', v)} />
        <SearchResults q={q} kind={kind} />
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
