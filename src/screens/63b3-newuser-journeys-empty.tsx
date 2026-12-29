/** 63b3-NewUser-Journeys-Empty — Figma 1834:40474 */
import { useInitiatives } from '../app/initiatives';
import { ArtCamp, AssistantButton, Button } from '../design-system/components';
import { go, set } from '../lib/actions';
import { Art, Screen, StatusBarSpace, TabBar } from '../ui';
import { Initiatives } from '../ui/Initiatives';

/** مبادرات المستخدمة الجديدة: فاضية أول يوم، وتظهر فيها اللقاءات والتسجيلات أول بأول (63b4) */
export function NewUserJourneys({ name }: { name: string }) {
  const empty = !useInitiatives().length;
  return (
    <Screen name={name} size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full min-h-[56px] shrink-0 flex items-center px-[20px]">
        <p className="w-full text-right text-[24px] font-bold leading-[32px] text-text-primary">مبادراتي</p>
      </div>
      {empty ? (
        <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center px-[20px] pb-[168px] overflow-y-auto scrollbar-none">
          <ArtCamp v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="w-full flex flex-col gap-[8px] text-center">
            <p className="text-[20px] font-bold leading-[28px] text-text-primary">ما عندك مبادرات بعد</p>
            <p className="text-[16px] font-normal leading-[24px] text-text-secondary">
              سجّل في معسكر أو برنامج أو لقاء، وتلاقي مبادراتك وحالة طلباتك هنا.
            </p>
          </div>
          <Button
            v="primary-default-full"
            className="relative w-[310px] min-h-[48px] shrink-0"
            t={['استكشف المبادرات']}
            a={[[go('10-visitor-activities-all', 'fade')]]}
          />
        </div>
      ) : (
        <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[12px] items-start pt-[4px] px-[20px] overflow-y-auto overscroll-contain scrollbar-none">
          <Initiatives />
          <div className="relative w-full h-[168px] shrink-0 wide-row" />
        </div>
      )}
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'journeys'), go('70-trainee-assistant-start', 'forward')]]}
      />
      <TabBar
        active={2}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [go('10-visitor-activities-all', 'none')] },
          { label: 'مبادراتي', icon: 'route', on: [] },
          { label: 'حسابي', icon: 'user', on: [] },
        ]}
      />
    </Screen>
  );
}
export default function Screen63b3NewuserJourneysEmpty() {
  return <NewUserJourneys name="63b3-newuser-journeys-empty" />;
}
