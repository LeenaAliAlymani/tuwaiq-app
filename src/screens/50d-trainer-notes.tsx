/** 50d-Trainer-Notes — Figma 992:39238 */
import { cx } from '../lib/cx';
import { setField } from '../lib/store';
import { TextArea, useField } from '../ui/Form';
import { say } from '../app/people';
import { Art, Screen, StatusBarSpace } from '../ui';
import { call, go, open, set } from '../lib/actions';
import { Button, SectionHeader, TopBar } from '../design-system/components';

export default function Screen50dTrainerNotes() {
  const draft = useField('50|ملاحظة').trim();
  const sent: string[] = JSON.parse(useField('50|مرسلة', '[]'));
  return (
    <Screen name="50d-trainer-notes" size="wide" layout="flex flex-col items-end" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['الملاحظات']}
        a={[[go('50b-trainer-bootcamp-default', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[12px] items-end pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">ملاحظة جديدة</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
                {say('إلى شهد العتيبي، المشروع 3: النموذج الأولي')}
              </p>
            </div>
          </div>
          <TextArea id="50|ملاحظة" label="ملاحظة جديدة" placeholder="اكتب ملاحظتك هنا" slash />
          <Button
            v="primary-default-full"
            className={cx('relative w-full min-h-[48px] shrink-0', !draft && 'is-off')}
            t={['أرسل الملاحظة']}
            a={[
              draft
                ? [
                    call(() => {
                      setField('50|مرسلة', JSON.stringify([draft, ...sent]));
                      setField('50|ملاحظة', '');
                    }),
                    set('toast/title', 'أرسلنا ملاحظتك'),
                    set('toast/body', 'تلقاها في ملاحظاتك السابقة.'),
                    open('00c-shared-toastoverlay', 'fade'),
                  ]
                : [],
            ]}
          />
        </div>
        <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['ملاحظات سابقة']} />
        {sent.map((note, i) => (
          <div
            key={i}
            className="relative w-full wide-row shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          >
            <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">{say('شهد العتيبي')}</p>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
                  المشروع 3: النموذج الأولي، الآن
                </p>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
              <Art name="pencil-32" className="relative" />
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px]">
                <p className="w-full text-right text-[12px] font-semibold leading-[16px] text-text-action">الملاحظة</p>
                <p className="w-full text-right text-[14px] font-medium leading-[22px] text-text-primary">{note}</p>
              </div>
            </div>
          </div>
        ))}
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">{say('شهد العتيبي')}</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
                المشروع 3: النموذج الأولي، 19 ديسمبر
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">الملاحظة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                ركّزي على المهمة الأساسية، واختبري النموذج مع ثلاثة مشاركين.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">خالد الدوسري</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
                المشروع 3: النموذج الأولي، 19 ديسمبر
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">الملاحظة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                الخطوات واضحة، وحّد أحجام الأزرار في كل الشاشات.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">{say('شهد العتيبي')}</p>
              <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
                المشروع 2: خريطة الرحلة، 12 ديسمبر
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
            <Art name="pencil-32" className="relative" />
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">الملاحظة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                أضيفي مشاعر المستخدم في كل مرحلة.
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[100px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
