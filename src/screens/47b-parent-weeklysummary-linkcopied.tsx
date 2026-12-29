/** 47b-Parent-WeeklySummary-LinkCopied — Figma 611:27993 */
import { say } from '../app/people';
import { Art, After, MountainProgress, Screen, StatusBarSpace } from '../ui';
import { go, open, set, when, ref, eq } from '../lib/actions';
import { Avatar, ConfirmationToast, TopBar } from '../design-system/components';

export default function Screen47bParentWeeklysummaryLinkcopied() {
  return (
    <Screen
      name="47b-parent-weeklysummary-linkcopied"
      size="wide"
      camp="tuwaiq"
      layout="flex flex-col items-start"
      className="bg-surface-base"
    >
      <After seconds={2.4} on={[go('47-parent-weeklysummary-default', 'fade')]} />
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="icon"
        className="relative w-full min-h-[56px] shrink-0"
        t={[say('ملخص فهد الأسبوعي')]}
        a={[
          [
            when([eq(ref('nav/weekly-from'), 'fahad'), [go('46-parent-childprofile-progress', 'back')]], [true, []]),
            when([eq(ref('nav/weekly-from'), 'noura'), [go('46b-parent-childprofile-noura', 'back')]], [true, []]),
          ],
          [set('toast/title', 'تم نسخ الرابط'), set('toast/body', 'الصقه في أي مكان لمشاركته.'), open('00c-shared-toastoverlay', 'fade')],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full min-h-[44px] shrink-0 flex gap-[8px] justify-start items-center">
            <Art name="chevron-right-24" className="relative text-text-primary" />
            <p className="flex-1 min-w-0 text-center text-[16px] font-semibold leading-[24px] text-text-primary">13 – 17 ديسمبر</p>
            <div className="relative w-[24px] shrink-0 h-[24px]">
              <Art name="vector-9" className="absolute left-[9px] top-[6px] text-text-secondary" />
            </div>
          </div>
          <p className="w-full shrink-0 text-center text-[24px] font-bold leading-[32px] text-text-primary">أسبوع جيد، وتنقصه مهمة واحدة</p>
        </div>
        <MountainProgress
          className="relative w-full h-[214px] shrink-0"
          percent={10}
          title={'بداية الطريق'}
          subtitle={'أول قطعة من الجبل'}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-brand-soft rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-action">2 من 3</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-primary">مهام مسلّمة</p>
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-action">باقي مهمة</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-success rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-surface-success">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-success">3 من 3</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-primary">أيام الحضور</p>
            <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-success">مكتملة</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
            <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
              ملاحظات المدرب
            </p>
            <Art name="message-44" className="relative" />
          </div>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
              <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['س']} />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المدربة سارة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">الخميس 17 ديسمبر</p>
              </div>
            </div>
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              {say('فهد متفاعل ويطرح أفكارًا جيدة. يحتاج وقتًا إضافيًا لإكمال رسم الشخصية.')}
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">ما يفيد هذا الأسبوع</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-icon-default" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                تسليم «شخصية اللعبة» قبل الثلاثاء
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-icon-default" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                {say('مراجعة قواعد اللعبة مع فهد')}
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <ConfirmationToast
        v="default"
        className="absolute left-[20px] right-[20px] top-[calc(62px+var(--dt))] min-h-[60px]"
        t={['تم نسخ الرابط', 'الصقه في أي محادثة لمشاركة الملخص.']}
      />
    </Screen>
  );
}
