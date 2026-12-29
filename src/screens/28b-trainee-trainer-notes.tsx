/** 28b-Trainee-Trainer-Notes — Figma 915:37666 */
import { say } from '../app/people';
import { PersonAvatar } from '../ui/PersonAvatar';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go } from '../lib/actions';
import { StatusTag, TopBar } from '../design-system/components';

export default function Screen28bTraineeTrainerNotes() {
  return (
    <Screen name="28b-trainee-trainer-notes" size="wide" layout="flex flex-col items-end" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['ملاحظات المدرب']}
        a={[[go('28-trainee-bootcamp-overview', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[12px] items-end pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center pt-[4px] pb-[8px] overflow-hidden">
          <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
            <PersonAvatar who="abdullah" scale={0.315} x={-5.2} y={-6.75} mouth={1.57} />
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
            <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">{say('المدرب عبدالله')}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[20px] text-text-secondary">3 ملاحظات على مشاريعك</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">المشروع 3: النموذج الأولي</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">19 ديسمبر</p>
            </div>
            <StatusTag v="warning" className="relative shrink-0 h-[24px]" t={['قبل التسليم']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">للتحسين</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                ركّزي على المهمة الأساسية، واختبري النموذج مع ثلاثة مشاركين.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">المشروع 2: خريطة الرحلة</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">12 ديسمبر</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['89/100']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="check-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-success">نقاط القوة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                الخريطة تغطي كل مراحل رحلة المراجع.
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">للتحسين</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                أضيفي مشاعر المستخدم في كل مرحلة.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">المشروع 1: أبحاث المستخدم</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">3 ديسمبر</p>
            </div>
            <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['95/100']} />
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="check-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-success">نقاط القوة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                أسئلة المقابلات واضحة وغير موجّهة.
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">للتحسين</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                اكتبي النتائج في نقاط أقصر.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[100px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
