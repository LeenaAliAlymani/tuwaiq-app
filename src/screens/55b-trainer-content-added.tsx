/** 55b-Trainer-Content-Added — Figma 524:28042 */
import { Art, After, Screen, StatusBarSpace } from '../ui';
import { go, open, set } from '../lib/actions';
import { Button, ConfirmationToast, SectionHeader, TopBar } from '../design-system/components';

export default function Screen55bTrainerContentAdded() {
  return (
    <Screen name="55b-trainer-content-added" minHeight={559} layout="flex flex-col items-start" className="bg-surface-base">
      <After seconds={3} on={[go('55-trainer-content-ratings', 'fade')]} />
      <Art name="pixel-wave" className="absolute right-[21px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[20px] top-[calc(10px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['محتوى المعسكر']}
        a={[[go('55-trainer-content-ratings', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[16px] justify-start items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تقييمات المتدربين</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
              يظهر متوسط كل درس هنا بعد أن يقيّمه المتدربون.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['الأسبوع 7']} />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <Art name="play" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                التخطيط لاختبار المستخدم
              </p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">فيديو، 18 دقيقة</p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <div className="relative w-[40px] shrink-0 h-[40px] flex justify-center items-center rounded-[12px]">
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-10" className="absolute left-[3.33px] top-[1.67px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">كتابة مهام الاختبار</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">نشاط، 10 دقائق</p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <Art name="play" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">اختيار المشاركين</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">فيديو، 12 دقيقة</p>
            </div>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]">
            <div className="relative w-[40px] shrink-0 h-[40px] flex justify-center items-center rounded-[12px]">
              <div className="relative w-[20px] shrink-0 h-[20px]">
                <Art name="vector-10" className="absolute left-[3.33px] top-[1.67px] text-icon-default" />
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">تحليل النتائج</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">نشاط، 15 دقيقة</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full-6"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إضافة محتوى']}
          a={[
            [
              set('toast/title', 'المحتوى مضاف'),
              set('toast/body', 'كل دروس الأسبوع 7 ظاهرة للمتدربين.'),
              open('00c-shared-toastoverlay', 'fade'),
            ],
          ]}
        />
      </div>
      <ConfirmationToast
        v="default"
        className="absolute left-[20px] right-[20px] top-[calc(62px+var(--dt))] min-h-[60px]"
        t={['تمت إضافة المحتوى', '«تحليل النتائج» صار ظاهر للمتدربين.']}
      />
    </Screen>
  );
}
