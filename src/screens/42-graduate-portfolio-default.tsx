/** 42-Graduate-Portfolio-Default — Figma 168:2922 */
import { say } from '../app/people';
import { PersonAvatar } from '../ui/PersonAvatar';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, open, set } from '../lib/actions';
import { PhotoPlaceholder, StatusTag, TopBar } from '../design-system/components';

export default function Screen42GraduatePortfolioDefault() {
  return (
    <Screen name="42-graduate-portfolio-default" minHeight={754} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="icon"
        className="relative w-full min-h-[56px] shrink-0"
        t={['ملف المشاريع']}
        a={[
          [go('39-graduate-home-default', 'back')],
          [set('toast/title', 'تم نسخ الرابط'), set('toast/body', 'الصقه في أي مكان لمشاركته.'), open('00c-shared-toastoverlay', 'fade')],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[24px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <div className="relative w-[64px] shrink-0 h-[64px] bg-surface-motif rounded-full overflow-hidden">
            <PersonAvatar who="reem" scale={0.4} y={-2.8} mouth={2.0} />
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{say('ريم القحطاني')}</p>
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">مهندسة سحابة مبتدئة</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المهارات</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['إدارة الخوادم']} />
            <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['الأتمتة']} />
            <StatusTag v="brand" className="relative shrink-0 h-[24px]" t={['مراقبة الأنظمة']} />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start">
          <PhotoPlaceholder v="default" className="relative w-full min-h-[140px] shrink-0" t={['صورة المشروع', '353 × 140']} />
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">منصة حجز المواعيد</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              المشروع النهائي مع فريق من 3
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start">
          <PhotoPlaceholder v="default" className="relative w-full min-h-[140px] shrink-0" t={['صورة المشروع', '353 × 140']} />
          <div className="relative w-full shrink-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">لوحة مراقبة الخدمات</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">مشروع فردي في الأسبوع 6</p>
          </div>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]"
          on={[
            set('toast/title', 'تم نسخ الرابط'),
            set('toast/body', 'الصقه في أي مكان لمشاركته.'),
            open('00c-shared-toastoverlay', 'fade'),
          ]}
        >
          <Art name="share" className="relative text-text-on-action" />
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">
            مشاركة رابط الملف
          </p>
        </Tap>
      </div>
    </Screen>
  );
}
