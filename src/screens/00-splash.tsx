/** 00 · السبلاش — بصمة طويق (2ث) — Figma 315:56213 */
import { useEffect } from 'react';
import { afterSplash } from '../app/navigation';
import { screens } from '../data/screens';
import { After, Screen, img } from '../ui';
import { SplashLogo } from '../ui/SplashLogo';
import { go } from '../lib/actions';

export default function Screen00Splash() {
  // الانتقال فوري كما في Figma، فنجهّز الشاشة التالية وصورتها أثناء السبلاش
  useEffect(() => {
    const next = afterSplash();
    void screens[next].component.preload();
    if (next === '01-onboarding-intro') new Image().src = img('graduation-crowd');
  }, []);
  return (
    <Screen name="00-splash" className="bg-[#f8f6ff] dark:bg-[#282240]">
      <After seconds={1.7} on={[go('01-onboarding-intro', 'none')]} />
      <SplashLogo className="absolute left-[calc(50%-103.5px)] top-[calc(50%-89px)]" />
    </Screen>
  );
}
