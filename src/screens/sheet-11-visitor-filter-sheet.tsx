/** Overlay / 11-Visitor-Filter-Sheet — Figma 852:36123 */
import { useState } from 'react';
import { countLabel, filterGroups, matches, noFilters, saveFilters, startOptions, toggled, useFilters } from '../app/discover';
import { Button } from '../design-system/components';
import { call, close, go } from '../lib/actions';
import { setVar } from '../lib/store';
import { Art, Screen, Tap } from '../ui';
import { Chip } from '../ui/Chips';

/** الاختيارات مسودة: ما تتغير القائمة إلا بزر العرض، والعدد يتحدث مع كل اختيار */
export default function ScreenSheet11VisitorFilterSheet() {
  const [draft, setDraft] = useState(useFilters());
  const count = matches(draft).length;
  return (
    <Screen name="sheet-11-visitor-filter-sheet" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100%-40px)] overflow-hidden"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex justify-between items-center px-[22px]">
          <p className="shrink-0 whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">تصفية الأنشطة</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-canvas rounded-[14px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[close()]}
            label="إغلاق"
          >
            <Art name="x" className="relative text-icon-default" />
          </Tap>
        </div>
        <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] px-[22px] pb-[8px] overflow-y-auto overscroll-contain scrollbar-none">
          {filterGroups.map((g) => (
            <div key={g.key} className="relative w-full shrink-0 flex flex-col gap-[8px]">
              <p className="w-full text-right text-[16px] font-semibold leading-[24px] text-text-primary">{g.label}</p>
              <div className="flex flex-wrap gap-[8px]">
                {g.options.map((o) => (
                  <Chip key={o} label={o} on={draft[g.key].includes(o)} onClick={() => setDraft(toggled(draft, g.key, o))} />
                ))}
              </div>
            </div>
          ))}
          <label className="tap relative w-full shrink-0 min-h-[56px] flex gap-[12px] items-center">
            <Art name="calendar-24" className="relative text-icon-default" />
            <span className="flex-1 min-w-0">
              <span className="block text-right text-[16px] font-semibold leading-[24px] text-text-primary">يبدأ</span>
              <span className="block text-right text-[14px] font-normal leading-[20px] text-text-secondary">{draft.start}</span>
            </span>
            <Art name="chevron-down-20" className="relative text-icon-default" />
            <select
              aria-label="بداية النشاط"
              value={draft.start}
              onChange={(e) => setDraft({ ...draft, start: e.target.value })}
              className="absolute inset-0 size-full opacity-0 text-[16px]"
            >
              {startOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] items-center pt-[16px] pb-[24px] px-[22px] bg-surface-sheet">
          <Button
            v={count ? 'primary-default-full' : 'secondary-default-full'}
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={[count ? `عرض ${countLabel(count)}` : 'لا توجد نتائج']}
            a={[
              count
                ? [
                    call(() => {
                      saveFilters(draft);
                      setVar('discover/kind', 'الكل');
                    }),
                    go('10-visitor-activities-all', 'fade'),
                  ]
                : [],
            ]}
          />
          <Button
            v="secondary-default-full"
            className="relative w-[130px] shrink-0 min-h-[48px]"
            t={['إعادة تعيين']}
            a={[[call(() => setDraft(noFilters))]]}
          />
        </div>
      </div>
    </Screen>
  );
}
