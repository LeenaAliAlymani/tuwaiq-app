/** 48-Parent-RegisterChild-Default — Figma 168:3629 */
import { say } from '../app/people';
import { PersonAvatar } from '../ui/PersonAvatar';
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { go, set, when, change, ref, eq } from '../lib/actions';
import { Selector, TopBar } from '../design-system/components';

export default function Screen48ParentRegisterchildDefault() {
  return (
    <Screen name="48-parent-registerchild-default" minHeight={653} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تسجيل ابنك']}
        a={[[go('13-visitor-activitydetails-open', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
            معسكر هندسة تطبيقات الذكاء الاصطناعي
          </p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
            4 أسابيع، يبدأ الأحد 10 يناير، الرياض
          </p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">من تريد تسجيله؟</p>
          <Swap
            id={'48-parent-registerchild-default/337:11457'}
            set="child-picker"
            init="الاختيار=نورة"
            icons={{ 'إضافة / Selector': 'selector-radio-on' }}
            className="relative w-full shrink-0"
          >
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-end">
              <div
                className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-dependent-mint rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-theme-accent"
                data-camp="tuwaiq"
              >
                <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
                  <PersonAvatar who="noura" scale={0.25} y={-1.75} mouth={1.25} />
                </div>
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{say('نورة')}</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary-on-soft">
                    16 عامًا، العمر مناسب
                  </p>
                </div>
                <Selector v="radio-on" className="relative w-[24px] shrink-0 h-[24px]" />
              </div>
              <Tap
                className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-p-dependent-theme-color rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
                data-camp="tuwaiq"
                on={[
                  set('child/pick', 'فهد'),
                  set('child/button-state', 'Disabled'),
                  set('child/consent', 'أوافق على مشاركة ابني في المعسكر.'),
                  change('child-picker', 'الاختيار=فهد'),
                ]}
              >
                <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
                  <PersonAvatar who="fahad" scale={0.315} x={-5.2} y={-6.75} mouth={1.57} />
                </div>
                <div className="relative flex-1 min-w-0 flex flex-col items-start">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{say('فهد')}</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                    غير متاح، العمر المطلوب من 15 إلى 17
                  </p>
                </div>
                <Selector v="radio-off" className="relative w-[24px] shrink-0 h-[24px]" />
              </Tap>
            </div>
          </Swap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start pt-[8px] pb-[8px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              طبيعة البرنامج
            </p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">عملي</p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الوقت</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">4:00 – 7:00 م</p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">نمط الحضور</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">حضوري</p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الشهادة</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">شهادة حضور</p>
          </div>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Swap
          id={'48-parent-registerchild-default/168:3623'}
          set="button"
          init="Type=Primary, State=Default, Size=Full"
          bind={{ State: 'child/button-state' }}
          t={{ label: 'متابعة' }}
          className="relative w-full min-h-[48px] shrink-0"
          on={[when([eq(ref('child/pick'), 'نورة'), [go('48g-parent-registerchild-review', 'forward')]], [true, []])]}
        >
          <Tap
            className="relative w-full min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]"
            on={[when([eq(ref('child/pick'), 'نورة'), [go('48g-parent-registerchild-review', 'forward')]], [true, []])]}
          >
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">متابعة</p>
          </Tap>
        </Swap>
      </div>
    </Screen>
  );
}
