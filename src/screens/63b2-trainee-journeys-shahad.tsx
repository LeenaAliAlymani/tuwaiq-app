/** 63b2-Trainee-Journeys-Shahad — Figma 976:38594 */
import { Initiatives } from '../ui/Initiatives';
import { Art, Screen, StatusBarSpace, TabBar } from '../ui';
import { go, set } from '../lib/actions';
import { AssistantButton } from '../design-system/components';
import { openAssistant } from '../data/assistant';

export default function Screen63b2TraineeJourneysShahad() {
  return (
    <Screen name="63b2-trainee-journeys-shahad" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">مبادراتي</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <Initiatives />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'journeys'), ...openAssistant()]]}
      />
      <TabBar
        active={2}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [go('23-trainee-home-default', 'fade')] },
          { label: 'اكتشف', icon: 'compass', on: [go('10-visitor-activities-all', 'fade')] },
          { label: 'مبادراتي', icon: 'route', on: [] },
          { label: 'حسابي', icon: 'user', on: [go('63a-trainee-profile-star', 'fade')] },
        ]}
      />
    </Screen>
  );
}
