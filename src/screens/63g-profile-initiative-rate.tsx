/** 63g-Profile-Initiative-Rate — Figma 650:29989 */
import { Art, Screen, StatusBarSpace, Swap, TabBar, Tap, Value } from '../ui';
import { change, go, ref, set, when, eq, neq, and, add } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen63gProfileInitiativeRate() {
  return (
    <Screen name="63g-profile-initiative-rate" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تقييم المبادرة']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'back')]],
              [true, [go('63f-profile-initiatives', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
          <Value of="initiative/title" />
        </p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
          قيّم ما يهمك من 1 إلى 5، وكل الأسئلة اختيارية. تقييمك يصل إلى الأكاديمية دون اسمك.
        </p>
        <Swap
          id={'63g-profile-initiative-rate/668:18222'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                ما مدى رضاك عن مرحلة التسجيل والقبول؟
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18244'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'ما مدى رضاك عن قاعات ومرافق وخدمات الأكاديمية؟', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                ما مدى رضاك عن قاعات ومرافق وخدمات الأكاديمية؟
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18266'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'كانت المواد التعليمية والشروحات واضحة ومنظمة وسهلة الفهم', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                كانت المواد التعليمية والشروحات واضحة ومنظمة وسهلة الفهم
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18288'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'تضمن المحتوى التدريبي مجموعة متنوعة من أساليب التدريس التي أبقتني مهتمًا وشجعت مشاركتي', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                تضمن المحتوى التدريبي مجموعة متنوعة من أساليب التدريس التي أبقتني مهتمًا وشجعت مشاركتي
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18310'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'أدى التدريب إلى تحسن ملحوظ في معرفتي أو مهاراتي أو ثقتي بذاتي', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                أدى التدريب إلى تحسن ملحوظ في معرفتي أو مهاراتي أو ثقتي بذاتي
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18332'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{
            'نص السؤال': 'استخدم المدرب استراتيجيات تعليمية، مثل: النقاشات التفاعلية، الأنشطة العملية، والأمثلة الواقعية',
            وصف: 'راضي جدًا',
          }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                استخدم المدرب استراتيجيات تعليمية، مثل: النقاشات التفاعلية، الأنشطة العملية، والأمثلة الواقعية
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18354'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{
            'نص السؤال': 'استخدام المدرب الأدوات أو التقنيات اللازمة بشكل فعال وقام بمساعدتي في عمل التطبيقات العملية',
            وصف: 'راضي جدًا',
          }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                استخدام المدرب الأدوات أو التقنيات اللازمة بشكل فعال وقام بمساعدتي في عمل التطبيقات العملية
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18376'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'يستمع المدرب إلى استفساراتي وتساؤلاتي وعمل على فهمي وتوجيهي بشكل فعال', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                يستمع المدرب إلى استفساراتي وتساؤلاتي وعمل على فهمي وتوجيهي بشكل فعال
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18398'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'النصائح والإرشادات التي يقدمها المدرب بناءة وعملية وساعدتني على التحسن', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                النصائح والإرشادات التي يقدمها المدرب بناءة وعملية وساعدتني على التحسن
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18420'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'دمج المدرب المحتوى العملي والنظري بشكل فعال، مما يضمن الجمع بين الفهم والتطبيق', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                دمج المدرب المحتوى العملي والنظري بشكل فعال، مما يضمن الجمع بين الفهم والتطبيق
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18442'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'ما مدى رضاك العام عن جودة التدريب الذي قدمه المدرب؟', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                ما مدى رضاك العام عن جودة التدريب الذي قدمه المدرب؟
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18464'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{
            'نص السؤال': 'استخدم المدرب الأدوات التقنية والمنصات بشكل فعال أثناء المعسكر أو البرامج لتحسين تجربتي التعليمية',
            وصف: 'راضي جدًا',
          }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                استخدم المدرب الأدوات التقنية والمنصات بشكل فعال أثناء المعسكر أو البرامج لتحسين تجربتي التعليمية
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18486'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'ما مدى رضاك عن أداء مساعد المدرب؟', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                ما مدى رضاك عن أداء مساعد المدرب؟
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <Swap
          id={'63g-profile-initiative-rate/668:18508'}
          set="rating-question"
          init="الاختيار=بدون"
          t={{ 'نص السؤال': 'ما مدى احتمالية أن توصي أصدقائك أو معارفك بأكاديمية طويق مستقبلًا؟', وصف: 'راضي جدًا' }}
          className="relative w-full shrink-0"
        >
          <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <div className="relative w-full shrink-0 flex gap-[4px] justify-end items-start overflow-hidden">
              <p className="flex-1 min-w-0 self-stretch text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                ما مدى احتمالية أن توصي أصدقائك أو معارفك بأكاديمية طويق مستقبلًا؟
              </p>
            </div>
            <div className="relative w-full shrink-0 flex justify-between items-start overflow-hidden">
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=1')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">1</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">غير راضي</p>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=2')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">2</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=3')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">3</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=4')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">4</p>
                </Tap>
              </div>
              <div className="relative w-[56px] shrink-0 flex flex-col gap-[4px] items-center overflow-hidden">
                <Tap
                  className="relative w-[44px] min-h-[44px] shrink-0 flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden"
                  on={[set('rate/answered-count', add(ref('rate/answered-count'), 1)), change('rating-question', 'الاختيار=5')]}
                >
                  <p className="shrink-0 text-left whitespace-nowrap font-plex text-[16px] font-semibold text-text-primary">5</p>
                </Tap>
                <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">راضي جدًا</p>
              </div>
            </div>
          </div>
        </Swap>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
            هل ترغب بإضافة أي ملاحظات حول المدرب أو العملية التعليمية أو المحتوى التدريبي أو غيرها؟
          </p>
          <div className="relative w-full min-h-[128px] shrink-0 flex flex-col justify-between items-end pt-[12px] pb-[12px] pr-[16px] pl-[16px] bg-surface-base rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong overflow-hidden">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-secondary">اكتب ملاحظاتك هنا</p>
            <p className="w-full shrink-0 text-left text-[12px] font-medium leading-[16px] text-text-secondary">0 / 500</p>
          </div>
        </div>
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['إرسال التقييم']}
          a={[[go('63g2-profile-initiative-rated', 'fade')]]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
      <TabBar
        active={3}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09-guest-home', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          { label: 'اكتشف', icon: 'compass', on: [go('10-visitor-activities-all', 'fade')] },
          {
            label: 'مبادراتي',
            icon: 'route',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09d-guest-journeys', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'fade')]], [true, []]),
              when(
                [and(neq(ref('user/home'), 'guest'), neq(ref('user/home'), 'trainee')), [go('63b-shared-journeys-default', 'fade')]],
                [true, []],
              ),
            ],
          },
          {
            label: 'حسابي',
            icon: 'user',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09e-guest-profile', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('63-shared-profile-roleswitcher', 'fade')]], [true, []]),
            ],
          },
        ]}
      />
    </Screen>
  );
}
