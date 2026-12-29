/** 30-Trainee-Assignment-Empty — Figma 192:11081 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go } from '../lib/actions';
import { ArtFiles, Button, TopBar } from '../design-system/components';

export default function Screen30TraineeAssignmentEmpty() {
  return (
    <Screen name="30-trainee-assignment-empty" minHeight={466} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['المشروع 3']}
        a={[[go('28-trainee-bootcamp-overview', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtFiles v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">لا مشاريع مطلوبة الآن</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              يظهر المشروع هنا مع موعد تسليمه بعد أن ينشره المدرب.
            </p>
          </div>
        </div>
        <Button
          v="primary-default-full"
          className="relative w-[310px] min-h-[48px] shrink-0"
          t={['العودة إلى المعسكر']}
          a={[[go('28-trainee-bootcamp-overview', 'back')]]}
        />
      </div>
    </Screen>
  );
}
