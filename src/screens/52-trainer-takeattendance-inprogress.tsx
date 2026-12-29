/** 52-Trainer-TakeAttendance-InProgress — Figma 169:3599 */
import { Art, Screen, StatusBarSpace, Swap, Tap, Value } from '../ui';
import { change, go, open, ref, set, when, eq, neq, add, sub } from '../lib/actions';
import { Avatar, Button, Search, TopBar } from '../design-system/components';

export default function Screen52TrainerTakeattendanceInprogress() {
  return (
    <Screen name="52-trainer-takeattendance-inprogress" minHeight={734} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-9px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-30px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تحضير بعد الاستراحة']}
        a={[
          [
            when([eq(ref('nav/take-attendance-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/take-attendance-from'), 'camp'), [go('50b-trainer-bootcamp-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <div className="relative shrink-0 flex gap-[16px] justify-end items-center overflow-hidden">
              <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">
                  <Value of="attendance/present" />
                </p>
                <p className="w-[31px] shrink-0 self-stretch text-right text-[14px] font-normal leading-[20px] text-text-secondary">حاضر</p>
              </div>
              <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">
                  <Value of="attendance/absent" />
                </p>
                <p className="w-[31px] shrink-0 self-stretch text-right text-[14px] font-normal leading-[20px] text-text-secondary">غائب</p>
              </div>
              <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
                <p className="shrink-0 self-stretch text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">
                  <Value of="attendance/left" />
                </p>
                <p className="w-[25px] shrink-0 self-stretch text-right text-[14px] font-normal leading-[20px] text-text-secondary">باقي</p>
              </div>
            </div>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              الأحد 20 ديسمبر، 12:30 م
            </p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <Search
            v="default"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['ابحث بالاسم أو الهوية أو الإقامة']}
            a={[[set('nav/trainee-search-from', 'attendance'), go('52b-trainer-search-empty', 'none')]]}
          />
          <Button
            v="soft-default-compact"
            className="relative w-[116px] shrink-0 min-h-[44px]"
            t={['الكل حاضر']}
            a={[
              [
                set('attendance/trainee-1', 'حاضر'),
                set('attendance/trainee-2', 'حاضر'),
                set('attendance/trainee-3', 'حاضر'),
                set('attendance/trainee-4', 'حاضر'),
                set('attendance/trainee-5', 'حاضر'),
                set('attendance/trainee-6', 'حاضر'),
                set('attendance/present', 20),
                set('attendance/absent', 0),
                set('attendance/left', 0),
                set('toast/title', 'تم تحضير الكل'),
                set('toast/body', 'راجع القائمة ثم احفظ التحضير.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ش']} />
            <p className="flex-1 min-w-0 relative text-right text-[16px] font-semibold leading-[24px] text-text-primary">شهد العتيبي</p>
            <Swap
              id={'52-trainer-takeattendance-inprogress/493:26451'}
              set="attendance-choice"
              init="State=لم يُحدد"
              bind={{ State: 'attendance/trainee-1' }}
              className="relative shrink-0"
            >
              <div className="relative shrink-0 flex gap-[6px] justify-end items-start">
                <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حاضر</p>
                </div>
                <Tap
                  className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[change('attendance-choice', 'State=غائب')]}
                >
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غائب</p>
                </Tap>
              </div>
            </Swap>
            <Tap
              className="absolute left-[13px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-1'), 'حاضر'), [set('attendance/present', sub(ref('attendance/present'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-1'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when([neq(ref('attendance/trainee-1'), 'غائب'), [set('attendance/absent', add(ref('attendance/absent'), 1))]], [true, []]),
                set('attendance/trainee-1', 'غائب'),
              ]}
              label="زر غائب"
            ></Tap>
            <Tap
              className="absolute left-[91px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-1'), 'غائب'), [set('attendance/absent', sub(ref('attendance/absent'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-1'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when(
                  [neq(ref('attendance/trainee-1'), 'حاضر'), [set('attendance/present', add(ref('attendance/present'), 1))]],
                  [true, []],
                ),
                set('attendance/trainee-1', 'حاضر'),
              ]}
              label="زر حاضر"
            ></Tap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['خ']} />
            <p className="flex-1 min-w-0 relative text-right text-[16px] font-semibold leading-[24px] text-text-primary">خالد الدوسري</p>
            <Swap
              id={'52-trainer-takeattendance-inprogress/493:26456'}
              set="attendance-choice"
              init="State=لم يُحدد"
              bind={{ State: 'attendance/trainee-2' }}
              className="relative shrink-0"
            >
              <div className="relative shrink-0 flex gap-[6px] justify-end items-start">
                <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حاضر</p>
                </div>
                <Tap
                  className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[change('attendance-choice', 'State=غائب')]}
                >
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غائب</p>
                </Tap>
              </div>
            </Swap>
            <Tap
              className="absolute left-[13px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-2'), 'حاضر'), [set('attendance/present', sub(ref('attendance/present'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-2'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when([neq(ref('attendance/trainee-2'), 'غائب'), [set('attendance/absent', add(ref('attendance/absent'), 1))]], [true, []]),
                set('attendance/trainee-2', 'غائب'),
              ]}
              label="زر غائب"
            ></Tap>
            <Tap
              className="absolute left-[91px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-2'), 'غائب'), [set('attendance/absent', sub(ref('attendance/absent'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-2'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when(
                  [neq(ref('attendance/trainee-2'), 'حاضر'), [set('attendance/present', add(ref('attendance/present'), 1))]],
                  [true, []],
                ),
                set('attendance/trainee-2', 'حاضر'),
              ]}
              label="زر حاضر"
            ></Tap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ل']} />
            <p className="flex-1 min-w-0 relative text-right text-[16px] font-semibold leading-[24px] text-text-primary">لمى الشهري</p>
            <Swap
              id={'52-trainer-takeattendance-inprogress/493:26461'}
              set="attendance-choice"
              init="State=لم يُحدد"
              bind={{ State: 'attendance/trainee-3' }}
              className="relative shrink-0"
            >
              <div className="relative shrink-0 flex gap-[6px] justify-end items-start">
                <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حاضر</p>
                </div>
                <Tap
                  className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[change('attendance-choice', 'State=غائب')]}
                >
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غائب</p>
                </Tap>
              </div>
            </Swap>
            <Tap
              className="absolute left-[13px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-3'), 'حاضر'), [set('attendance/present', sub(ref('attendance/present'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-3'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when([neq(ref('attendance/trainee-3'), 'غائب'), [set('attendance/absent', add(ref('attendance/absent'), 1))]], [true, []]),
                set('attendance/trainee-3', 'غائب'),
              ]}
              label="زر غائب"
            ></Tap>
            <Tap
              className="absolute left-[91px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-3'), 'غائب'), [set('attendance/absent', sub(ref('attendance/absent'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-3'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when(
                  [neq(ref('attendance/trainee-3'), 'حاضر'), [set('attendance/present', add(ref('attendance/present'), 1))]],
                  [true, []],
                ),
                set('attendance/trainee-3', 'حاضر'),
              ]}
              label="زر حاضر"
            ></Tap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ن']} />
            <p className="flex-1 min-w-0 relative text-right text-[16px] font-semibold leading-[24px] text-text-primary">ناصر الغامدي</p>
            <Swap
              id={'52-trainer-takeattendance-inprogress/493:26466'}
              set="attendance-choice"
              init="State=لم يُحدد"
              bind={{ State: 'attendance/trainee-4' }}
              className="relative shrink-0"
            >
              <div className="relative shrink-0 flex gap-[6px] justify-end items-start">
                <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حاضر</p>
                </div>
                <Tap
                  className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[change('attendance-choice', 'State=غائب')]}
                >
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غائب</p>
                </Tap>
              </div>
            </Swap>
            <Tap
              className="absolute left-[13px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-4'), 'حاضر'), [set('attendance/present', sub(ref('attendance/present'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-4'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when([neq(ref('attendance/trainee-4'), 'غائب'), [set('attendance/absent', add(ref('attendance/absent'), 1))]], [true, []]),
                set('attendance/trainee-4', 'غائب'),
              ]}
              label="زر غائب"
            ></Tap>
            <Tap
              className="absolute left-[91px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-4'), 'غائب'), [set('attendance/absent', sub(ref('attendance/absent'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-4'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when(
                  [neq(ref('attendance/trainee-4'), 'حاضر'), [set('attendance/present', add(ref('attendance/present'), 1))]],
                  [true, []],
                ),
                set('attendance/trainee-4', 'حاضر'),
              ]}
              label="زر حاضر"
            ></Tap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['س']} />
            <p className="flex-1 min-w-0 relative text-right text-[16px] font-semibold leading-[24px] text-text-primary">سارة الحربي</p>
            <Swap
              id={'52-trainer-takeattendance-inprogress/493:26471'}
              set="attendance-choice"
              init="State=لم يُحدد"
              bind={{ State: 'attendance/trainee-5' }}
              className="relative shrink-0"
            >
              <div className="relative shrink-0 flex gap-[6px] justify-end items-start">
                <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حاضر</p>
                </div>
                <Tap
                  className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[change('attendance-choice', 'State=غائب')]}
                >
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غائب</p>
                </Tap>
              </div>
            </Swap>
            <Tap
              className="absolute left-[13px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-5'), 'حاضر'), [set('attendance/present', sub(ref('attendance/present'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-5'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when([neq(ref('attendance/trainee-5'), 'غائب'), [set('attendance/absent', add(ref('attendance/absent'), 1))]], [true, []]),
                set('attendance/trainee-5', 'غائب'),
              ]}
              label="زر غائب"
            ></Tap>
            <Tap
              className="absolute left-[91px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-5'), 'غائب'), [set('attendance/absent', sub(ref('attendance/absent'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-5'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when(
                  [neq(ref('attendance/trainee-5'), 'حاضر'), [set('attendance/present', add(ref('attendance/present'), 1))]],
                  [true, []],
                ),
                set('attendance/trainee-5', 'حاضر'),
              ]}
              label="زر حاضر"
            ></Tap>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[10px] pb-[10px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <Avatar v="40" className="relative w-[40px] shrink-0 min-h-[40px]" t={['ف']} />
            <p className="flex-1 min-w-0 relative text-right text-[16px] font-semibold leading-[24px] text-text-primary">فيصل الزهراني</p>
            <Swap
              id={'52-trainer-takeattendance-inprogress/493:26476'}
              set="attendance-choice"
              init="State=لم يُحدد"
              bind={{ State: 'attendance/trainee-6' }}
              className="relative shrink-0"
            >
              <div className="relative shrink-0 flex gap-[6px] justify-end items-start">
                <div className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">حاضر</p>
                </div>
                <Tap
                  className="relative w-[72px] shrink-0 min-h-[44px] flex justify-center items-center bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
                  on={[change('attendance-choice', 'State=غائب')]}
                >
                  <p className="flex-1 min-w-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">غائب</p>
                </Tap>
              </div>
            </Swap>
            <Tap
              className="absolute left-[13px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-6'), 'حاضر'), [set('attendance/present', sub(ref('attendance/present'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-6'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when([neq(ref('attendance/trainee-6'), 'غائب'), [set('attendance/absent', add(ref('attendance/absent'), 1))]], [true, []]),
                set('attendance/trainee-6', 'غائب'),
              ]}
              label="زر غائب"
            ></Tap>
            <Tap
              className="absolute left-[91px] w-[72px] top-[11px] h-[44px] overflow-hidden"
              on={[
                when([eq(ref('attendance/trainee-6'), 'غائب'), [set('attendance/absent', sub(ref('attendance/absent'), 1))]], [true, []]),
                when([eq(ref('attendance/trainee-6'), 'لم يُحدد'), [set('attendance/left', sub(ref('attendance/left'), 1))]], [true, []]),
                when(
                  [neq(ref('attendance/trainee-6'), 'حاضر'), [set('attendance/present', add(ref('attendance/present'), 1))]],
                  [true, []],
                ),
                set('attendance/trainee-6', 'حاضر'),
              ]}
              label="زر حاضر"
            ></Tap>
          </div>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['حفظ التحضير']}
          a={[
            [
              when(
                [
                  eq(ref('attendance/left'), 20),
                  [
                    set('toast/title', 'ما حضّرت أحد بعد'),
                    set('toast/body', 'اختر حاضر أو غائب لكل متدرب ثم احفظ.'),
                    open('00d-shared-toastoverlay-warning', 'fade'),
                  ],
                ],
                [
                  true,
                  [
                    set('toast/title', 'حُفظ التحضير'),
                    set('toast/body', 'وصل للأكاديمية، ورجعناك لصفحة المعسكر.'),
                    go('50c-trainer-bootcamp-confirmed', 'forward'),
                  ],
                ],
              ),
            ],
          ]}
        />
      </div>
    </Screen>
  );
}
