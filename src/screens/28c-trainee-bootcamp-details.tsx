/** 28c-Trainee-Bootcamp-Details — Figma 929:38316 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, set } from '../lib/actions';
import { FieldApps, ListRow, StatusTag, TopBar } from '../design-system/components';

export default function Screen28cTraineeBootcampDetails() {
  return (
    <Screen name="28c-trainee-bootcamp-details" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تفاصيل المعسكر']}
        a={[[go('28-trainee-bootcamp-overview', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col items-end pt-[8px] pb-[8px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <FieldApps v="default" className="relative w-full h-[116px] shrink-0" />
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
            <div className="relative shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
              <div className="relative shrink-0 h-[24px] flex justify-end items-center pr-[12px] pl-[12px] bg-type-camp rounded-full overflow-hidden">
                <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">معسكر</p>
              </div>
              <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['منضم']} />
            </div>
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">معسكر تصميم تجربة المستخدم</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">UX Design Bootcamp</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="layers-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفئة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">كبار</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="users-2" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">نمط الحضور</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">حضوري</p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 self-stretch flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="map-pin" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المنطقة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  الرياض، المقر الرئيسي
                </p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 self-stretch flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="calendar" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">التاريخ</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">
                  8 نوفمبر – 31 ديسمبر
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="clock-20" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">الفترة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">9:00 ص – 3:00 م</p>
              </div>
            </div>
            <div className="relative flex-1 min-w-0 flex gap-[8px] justify-start items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
              <Art name="timer" className="relative text-icon-default" />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">المدة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-primary">8 أسابيع</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الوصف</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            معسكر عملي تصمّم فيه تجربة المستخدم كاملة، من البحث وهيكلة التجربة إلى بناء النموذج واختباره.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الشروط</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">بكالوريوس في أي تخصص</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                معرفة أساسية ببرنامج Figma
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                التفرغ الكامل طوال المعسكر
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">سعودي الجنسية</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                اجتياز اختبار القبول العملي
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="check-20" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">حاسب محمول شخصي</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأهداف</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                إجراء أبحاث المستخدم وتحليلها
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
                رسم رحلة المستخدم وهيكلة التجربة
              </p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="flag" className="relative text-text-success" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">بناء نموذج أولي واختباره</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">طبيعة التدريب</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start rounded-[12px]">
            <Art name="presentation-20" className="relative text-icon-default" />
            <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">
              تعلم قائم على التطبيق العملي، مع ورش عمل وحلقات نقاش.
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المميزات</p>
          <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">مشروع تخرج متكامل</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">توجيه من خبراء تقنيين</p>
            </div>
            <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-start">
              <Art name="star" className="relative text-theme-blue-text" />
              <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">ورش تفاعلية مع مختصين</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المسميات الوظيفية</p>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
            <StatusTag v="neutral" className="relative shrink-0 h-[24px]" t={['Junior UX Designer']} />
            <StatusTag v="neutral" className="relative shrink-0 h-[24px]" t={['Junior UX Researcher']} />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الشهادة</p>
          <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">
            شهادة حضور من أكاديمية طويق عند إنهاء المعسكر.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">هل لديك سؤال؟</p>
          <ListRow
            v="chevron-2"
            className="relative w-full shrink-0"
            t={['الأسئلة الشائعة', 'القبول والحضور والشهادات']}
            a={[[set('nav/faq-from', 'camp-details'), go('64b-shared-faq', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
