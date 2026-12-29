/** 00 · صفحة التحميل — موشن (حلقة 3ث) — Figma 279:17058 */
import { Art, Screen } from '../ui';

export default function Screen00LoadingMotion() {
  return (
    <Screen name="00-loading-motion" minHeight={411} className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-mountain" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <Art name="shape" className="absolute left-[calc(50%-61.61px)] top-[calc(362.17px+var(--dt))] text-action-primary" />
      <Art name="shape-2" className="absolute left-[calc(50%-61.61px)] top-[calc(362.17px+var(--dt))] text-tq-accent-default trace" />
    </Screen>
  );
}
