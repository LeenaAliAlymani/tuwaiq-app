import { useEffect, useRef } from 'react';
import { goTo } from '../app/navigation';
import { remember } from '../app/discover';
import { setField, useStore } from '../lib/store';
import { Art } from './Art';

export const useQuery = () => useStore((s) => s.fields['search|activity'] ?? '');
export const setQuery = (q: string) => setField('search|activity', q);
/** يفتح نتائج الكلمة ويحفظها في البحث السابق */
export function openResults(q: string) {
  setQuery(q);
  remember(q);
  goTo('10d-shared-search-results', 'none');
}

/** مربع البحث: النتائج تتحدث مع الكتابة، والإدخال يحفظ الكلمة */
export function SearchBox({ focus }: { focus?: boolean }) {
  const q = useQuery();
  const box = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (focus) box.current?.focus({ preventScroll: true });
  }, [focus]);
  return (
    <form
      role="search"
      className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] items-center pr-[16px] pl-[4px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-focus"
      style={{ boxShadow: '0px 0px 0px 2px var(--border-focus)' }}
      onSubmit={(e) => {
        e.preventDefault();
        box.current?.blur();
        if (q.trim()) openResults(q.trim());
      }}
    >
      <Art name="search" className="relative text-icon-default" />
      <input
        ref={box}
        value={q}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحث عن معسكر أو برنامج أو فعالية"
        aria-label="بحث"
        enterKeyHint="search"
        autoComplete="off"
        dir="auto"
        className="field flex-1 min-w-0 h-[48px] text-right text-[16px] font-normal leading-[24px] text-text-primary placeholder:text-text-secondary"
      />
      {q && (
        <button
          type="button"
          aria-label="مسح"
          className="tap w-[44px] h-[44px] shrink-0 grid place-items-center text-icon-default"
          onClick={() => {
            setQuery('');
            box.current?.focus();
          }}
        >
          <Art name="x-20" className="relative" />
        </button>
      )}
    </form>
  );
}
