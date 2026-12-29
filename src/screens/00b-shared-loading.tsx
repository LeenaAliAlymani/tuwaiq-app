/** 00b-Shared-Loading — Figma 619:29929 */
import { Art, After, Screen } from '../ui';
import { go } from '../lib/actions';

export default function Screen00bSharedLoading() {
  return (
    <Screen name="00b-shared-loading" minHeight={411} className="bg-surface-base">
      <After seconds={3} on={[go('09-guest-home', 'fade')]} />
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-mountain" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <Art name="shape" className="absolute left-[calc(50%-61.61px)] top-[calc(362.17px+var(--dt))] text-action-primary" />
      <Art name="shape-2" className="absolute left-[calc(50%-61.61px)] top-[calc(362.17px+var(--dt))] text-tq-accent-default trace" />
    </Screen>
  );
}
