/** 49-Dependent-Home-Empty — Figma 192:15829 */
import { go } from '../lib/actions';
import { say } from '../app/people';
import { PersonAvatar } from '../ui/PersonAvatar';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { back } from '../lib/actions';
import { ArtDone, Button } from '../design-system/components';

export default function Screen49DependentHomeEmpty() {
  return (
    <Screen name="49-dependent-home-empty" camp="tuwaiq" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full shrink-0 flex gap-[4px] justify-start items-center pt-[4px] pb-[16px] pr-[12px] pl-[12px]">
          <Tap className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center" on={[back()]} label="رجوع">
            <Art name="chevron-right-24" className="relative text-icon-default" />
          </Tap>
          <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
            <PersonAvatar who="fahad" scale={0.315} x={-5.2} y={-6.75} mouth={1.57} />
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start pr-[8px]">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{say('مرحبًا فهد')}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الأحد 20 ديسمبر</p>
          </div>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[20px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtDone v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">لا مهام اليوم</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              ننبهك أول ما يضيف المدرب مهمة جديدة.
            </p>
          </div>
        </div>
        <Button
          v="primary-default-full"
          className="relative w-[310px] min-h-[48px] shrink-0"
          t={['عرض معسكري']}
          a={[[go('69b-themes-dependenthome-fahad', 'forward')]]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
