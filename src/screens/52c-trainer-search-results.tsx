/** 52c-Trainer-Search-Results — Figma 493:26574 */
import { TraineeResults } from '../ui/Grading';
import { Art, Screen, StatusBarSpace, TextField } from '../ui';
import { go } from '../lib/actions';
import { TopBar } from '../design-system/components';

export default function Screen52cTrainerSearchResults() {
  return (
    <Screen name="52c-trainer-search-results" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-9px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['البحث عن متدرب']}
        a={[[go('52b-trainer-search-empty', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 min-h-[48px] flex gap-[8px] justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
            <Art name="search" className="relative text-icon-default" />
            <TextField
              id={'search|trainee'}
              value={''}
              placeholder={'رقم الهوية أو الإقامة أو الاسم'}
              label={'بحث'}
              search
              className="text-right text-[16px] font-normal leading-[24px]"
            />
          </div>
        </div>
        <TraineeResults />
      </div>
    </Screen>
  );
}
