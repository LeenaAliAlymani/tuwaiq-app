/** 63f-Profile-Initiatives — Figma 647:29441 */
import { Initiatives } from '../ui/Initiatives';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go } from '../lib/actions';
import { TopBar } from '../design-system/components';

export default function Screen63fProfileInitiatives() {
  return (
    <Screen name="63f-profile-initiatives" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['المبادرات']}
        a={[[go('63b-shared-journeys-default', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <Initiatives />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
