/** 33-Trainee-BadgeLadder-Empty — Figma 192:11722 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, open, set } from '../lib/actions';
import { ArtCertificates, Button, TopBar } from '../design-system/components';

export default function Screen33TraineeBadgeladderEmpty() {
  return (
    <Screen name="33-trainee-badgeladder-empty" minHeight={442} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(24px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="icon"
        className="relative w-full min-h-[56px] shrink-0"
        t={['سلّم الشارات']}
        a={[
          [go('31-trainee-progress-mountain', 'back')],
          [set('toast/title', 'تم نسخ الرابط'), set('toast/body', 'الصقه في أي مكان لمشاركته.'), open('00c-shared-toastoverlay', 'fade')],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] justify-center items-center pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-[310px] shrink-0 flex flex-col gap-[16px] items-center">
          <ArtCertificates v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">لا شارات حتى الآن</p>
            <p className="w-full shrink-0 text-center text-[16px] font-normal leading-[24px] text-text-secondary">
              اجتز أول اختبار لتحصل على شارة التأسيسي.
            </p>
          </div>
        </div>
        <Button
          v="primary-default-full"
          className="relative w-[310px] min-h-[48px] shrink-0"
          t={['عرض التقدم']}
          a={[[go('31-trainee-progress-mountain', 'forward')]]}
        />
      </div>
    </Screen>
  );
}
