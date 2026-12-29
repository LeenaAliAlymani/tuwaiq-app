/** 00 · السبلاش — بصمة طويق (2ث) — Figma 315:56213 */
import { Art, After, Screen } from '../ui';
import { go } from '../lib/actions';

export default function Screen00Splash() {
  return (
    <Screen name="00-splash" minHeight={435} className="bg-surface-sheet">
      <After seconds={1.7} on={[go('01-onboarding-intro', 'fade')]} />
      <Art name="shape-3" className="absolute left-[calc(50%-103.5px)] top-[calc(337.75px+var(--dt))] splash-logo" />
      <Art name="shape-4" className="absolute right-[152px] top-[calc(377px+var(--dt))] text-[#4a2bad] splash-piece splash-0" />
      <Art name="shape-22" className="absolute right-[172px] top-[calc(357px+var(--dt))] text-[#4a2bad] splash-piece splash-1" />
      <Art name="shape-5" className="absolute left-[179px] top-[calc(337px+var(--dt))] text-[#4a2bad] splash-piece splash-2" />
      <Art name="shape-6" className="absolute left-[152px] top-[calc(352px+var(--dt))] text-[#4a2bad] splash-piece splash-3" />
    </Screen>
  );
}
