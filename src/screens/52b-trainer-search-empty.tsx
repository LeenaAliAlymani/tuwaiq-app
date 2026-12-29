/** 52b-Trainer-Search-Empty — Figma 493:26482 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, ref, when, eq } from '../lib/actions';
import { ArtNoResults, Search, TopBar } from '../design-system/components';

export default function Screen52bTrainerSearchEmpty() {
  return (
    <Screen name="52b-trainer-search-empty" minHeight={522} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-9px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['البحث عن متدرب']}
        a={[
          [
            when([eq(ref('nav/trainee-search-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/trainee-search-from'), 'attendance'), [go('52-trainer-takeattendance-inprogress', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <Search
            v="default-2"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['search|trainee', 'رقم الهوية أو الإقامة أو الاسم', 'بحث']}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-center pt-[96px] overflow-hidden">
          <ArtNoResults v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <p className="w-full shrink-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">ابحث عن أي متدرب</p>
          <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">
            اكتب رقم الهوية أو الإقامة أو الاسم، وتطلع لك النتائج هنا.
          </p>
        </div>
      </div>
    </Screen>
  );
}
