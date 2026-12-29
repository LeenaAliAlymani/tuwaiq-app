import { Art, Screen, StatusBarSpace, cx } from '../ui';
import { go, set } from '../lib/actions';
import { ArtPeople, Button, TopBar } from '../design-system/components';

/** 16-Applicant-Profile-Incomplete — Figma 165:1383 */
const rows = [
  { name: 'بيانات التواصل', state: 'مكتملة', done: true },
  { name: 'المؤهل العلمي', state: 'ناقص', done: false },
  { name: 'السيرة الذاتية', state: 'ناقصة', done: false },
];

export default function Screen16ApplicantProfileIncomplete() {
  return (
    <Screen name="16-applicant-profile-incomplete" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['التسجيل']}
        a={[[go('13-visitor-activitydetails-open', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[16px] items-center">
          <ArtPeople v="default" className="relative w-[267px] h-[210px] shrink-0" />
          <div className="w-full flex flex-col gap-[8px] text-center">
            <p className="text-[20px] font-bold leading-[28px] text-text-primary">أكمل ملفك الشخصي</p>
            <p className="text-[16px] font-normal leading-[24px] text-text-secondary">
              باقي المؤهل العلمي والسيرة الذاتية. أكملهما في موقع الأكاديمية، ثم ارجع لإكمال التسجيل.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col pt-[4px] pb-[12px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="min-h-[44px] flex items-center text-[16px] font-semibold leading-[24px] text-text-primary">ملفك الشخصي</p>
          {rows.map((r) => (
            <div key={r.name} className="min-h-[40px] flex justify-between items-center text-[14px] leading-[20px]">
              <p className="font-normal text-text-secondary">{r.name}</p>
              <p className={cx('font-semibold', r.done ? 'text-text-success' : 'text-text-error')}>{r.state}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إكمال الملف في الموقع']}
          a={[[set('nav/form-from', 'incomplete'), go('18-applicant-review-default', 'forward')]]}
        />
        <Button
          v="text-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['ليس الآن']}
          a={[[go('13-visitor-activitydetails-open', 'back')]]}
        />
      </div>
    </Screen>
  );
}
