/** 50d-Trainer-Notes — Figma 992:39238 */
import { Art, Screen, Show, StatusBarSpace, Swap, TabBar, Tap } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { SectionHeader, TopBar } from '../design-system/components';

export default function Screen50dTrainerNotes() {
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
                إلى شهد العتيبي، المشروع 3: النموذج الأولي
              </p>
            </div>
          </div>
          <Tap
            className="relative w-full min-h-[128px] shrink-0 flex flex-col justify-between items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-base rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
            on={[set('notes/field-empty', false), set('notes/field-filled', true), set('notes/send-button', 'Primary')]}
          >
            <Show when="notes/field-empty">
              <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">اكتب ملاحظتك هنا</p>
            </Show>
            <Show when="notes/field-filled">
              <p className="w-[285px] wide-row h-[48px] shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
                نموذجك صار أوضح، أضيفي شاشة تأكيد بعد الحجز.
              </p>
            </Show>
            <Show when="notes/field-empty">
              <p className="w-full shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">0 / 500</p>
            </Show>
            <Show when="notes/field-filled">
              <p className="w-[285px] wide-row h-[16px] shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">
                44 / 500
              </p>
            </Show>
          </Tap>
          <Swap
            id={'50d-trainer-notes/992:39412'}
            set="modern-button"
            init="Type=Disabled"
            bind={{ Type: 'notes/send-button' }}
            t={{ النص: 'أرسل الملاحظة' }}
            className="relative w-full min-h-[48px] shrink-0"
            on={[
              when(
                [
                  eq(ref('notes/field-filled'), true),
                  [
                    set('notes/sent', true),
                    set('notes/field-filled', false),
                    set('notes/field-empty', true),
                    set('notes/send-button', 'Disabled'),
                    set('toast/title', 'أرسلنا ملاحظتك'),
                    set('toast/body', 'تلقاها في ملاحظاتك السابقة.'),
                    open('00c-shared-toastoverlay', 'fade'),
                  ],
                ],
                [true, []],
              ),
            ]}
          >
            <Tap
              className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center bg-surface-disabled rounded-[16px]"
              on={[
                when(
                  [
                    eq(ref('notes/field-filled'), true),
                    [
                      set('notes/sent', true),
                      set('notes/field-filled', false),
                      set('notes/field-empty', true),
                      set('notes/send-button', 'Disabled'),
                      set('toast/title', 'أرسلنا ملاحظتك'),
                      set('toast/body', 'تلقاها في ملاحظاتك السابقة.'),
                      open('00c-shared-toastoverlay', 'fade'),
                    ],
                  ],
                  [true, []],
                ),
              ]}
            >
              <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-secondary">
                أرسل الملاحظة
              </p>
            </Tap>
          </Swap>
        </div>
        <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['ملاحظات سابقة']} />
        <Show when="notes/sent">
          <div className="relative w-full wide-row shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
              <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">شهد العتيبي</p>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
                  المشروع 3: النموذج الأولي، الآن
                </p>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
              <div className="relative w-[32px] shrink-0 h-[32px] flex justify-center items-center bg-surface-motif rounded-[8px] overflow-hidden">
                <div className="relative w-[16px] shrink-0 h-[16px]" />
              </div>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-end overflow-hidden">
                <p className="w-full shrink-0 text-right text-[12px] font-semibold leading-[16px] text-text-action">الملاحظة</p>
                <p className="w-full shrink-0 text-right text-[14px] font-medium leading-[22px] text-text-primary">
                  نموذجك صار أوضح، أضيفي شاشة تأكيد بعد الحجز.
                </p>
              </div>
            </div>
          </div>
        </Show>
        <div className="relative w-full shrink-0 card-cell flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-start overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">شهد العتيبي</p>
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
              <p className="w-full shrink-0 text-right text-[16px] font-bold leading-[24px] text-text-primary">شهد العتيبي</p>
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
      <TabBar
        active={2}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [go('50-trainer-home-default', 'fade')] },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'trainer'), go('10-visitor-activities-all', 'fade')] },
          { label: 'مبادراتي', icon: 'route', on: [go('63b-shared-journeys-default', 'fade')] },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when(
                [eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'fade')]],
                [true, [go('63-shared-profile-roleswitcher', 'fade')]],
              ),
            ],
          },
        ]}
      />
    </Screen>
  );
}
