/** 64b-Shared-FAQ — Figma 619:27907 */
import { Art, Screen, StatusBarSpace, Swap, Tap } from '../ui';
import { change, go, ref, set, when, eq, and } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen64bSharedFaq() {
  return (
    <Screen name="64b-shared-faq" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['الأسئلة الشائعة']}
        a={[
          [
            when([eq(ref('nav/faq-from'), 'settings'), [go('64-shared-settings-default', 'back')]], [true, []]),
            when([eq(ref('nav/faq-from'), 'details'), [go('13-visitor-activitydetails-open', 'back')]], [true, []]),
            when(
              [and(eq(ref('nav/faq-from'), 'profile'), eq(ref('user/home'), 'trainee')), [go('63a-trainee-profile-star', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/faq-from'), 'profile'), eq(ref('user/home'), 'guest')), [go('63-shared-profile-roleswitcher', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/faq-from'), 'profile'), eq(ref('user/home'), 'parent')), [go('63-shared-profile-roleswitcher', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/faq-from'), 'profile'), eq(ref('user/home'), 'trainer')), [go('63-shared-profile-roleswitcher', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/faq-from'), 'profile'), eq(ref('user/home'), 'graduate')), [go('63-shared-profile-roleswitcher', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/faq-from'), 'profile'), eq(ref('user/home'), 'exec')), [go('63-shared-profile-roleswitcher', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/faq-from'), 'profile'), eq(ref('user/home'), 'applicant')), [go('63-shared-profile-roleswitcher', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/faq-from'), 'profile'), eq(ref('user/home'), 'dependent')), [go('63-shared-profile-roleswitcher', 'back')]],
              [true, []],
            ),
            when([eq(ref('nav/faq-from'), 'assistant'), [go('70b-shared-assistant-answer', 'back')]], [true, []]),
            when([eq(ref('nav/faq-from'), 'camp-details'), [go('28c-trainee-bootcamp-details', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <Swap
          id={'64b-shared-faq/619:27991'}
          set="faq-item"
          init="الحالة=مفتوح"
          t={{ a: 'المعسكر تدريب مكثف وأطول، تتفرغ له وتطلع منه بمشاريع. البرنامج أقصر ويركّز على مهارة محددة.' }}
          className="relative w-full shrink-0"
          on={[change('faq-item', 'الحالة=مغلق')]}
        >
          <Tap
            className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[change('faq-item', 'الحالة=مغلق')]}
          >
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                ما هو الفرق بين المعسكر والبرنامج؟
              </p>
              <Art
                name="chevron-down-2"
                className="relative shrink-0 text-icon-default"
                style={{ transform: 'matrix(-1, 0, 0, -1, 0, 0)' }}
              />
            </div>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
              المعسكر تدريب مكثف وأطول، تتفرغ له وتطلع منه بمشاريع. البرنامج أقصر ويركّز على مهارة محددة.
            </p>
          </Tap>
        </Swap>
        <Swap
          id={'64b-shared-faq/619:27998'}
          set="faq-item"
          init="الحالة=مغلق"
          t={{ q: 'هل يوجد اختبار قبول؟' }}
          className="relative w-full shrink-0"
          on={[change('faq-item', 'الحالة=مفتوح')]}
        >
          <Tap
            className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[change('faq-item', 'الحالة=مفتوح')]}
          >
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">هل يوجد اختبار قبول؟</p>
              <Art name="chevron-down-2" className="relative text-icon-default" />
            </div>
          </Tap>
        </Swap>
        <Swap
          id={'64b-shared-faq/619:28004'}
          set="faq-item"
          init="الحالة=مغلق"
          t={{ q: 'متى يتم إغلاق التسجيل في البرنامج/المعسكر؟' }}
          className="relative w-full shrink-0"
          on={[change('faq-item', 'الحالة=مفتوح')]}
        >
          <Tap
            className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[change('faq-item', 'الحالة=مفتوح')]}
          >
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                متى يتم إغلاق التسجيل في البرنامج/المعسكر؟
              </p>
              <Art name="chevron-down-2" className="relative text-icon-default" />
            </div>
          </Tap>
        </Swap>
        <Swap
          id={'64b-shared-faq/619:28009'}
          set="faq-item"
          init="الحالة=مغلق"
          t={{ q: 'هل البرامج والمعسكرات باللغة العربية أو الإنجليزية؟' }}
          className="relative w-full shrink-0"
          on={[change('faq-item', 'الحالة=مفتوح')]}
        >
          <Tap
            className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[change('faq-item', 'الحالة=مفتوح')]}
          >
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                هل البرامج والمعسكرات باللغة العربية أو الإنجليزية؟
              </p>
              <Art name="chevron-down-2" className="relative text-icon-default" />
            </div>
          </Tap>
        </Swap>
        <Swap
          id={'64b-shared-faq/619:28014'}
          set="faq-item"
          init="الحالة=مغلق"
          t={{ q: 'ماذا تعني حالات التسجيل؟' }}
          className="relative w-full shrink-0"
          on={[change('faq-item', 'الحالة=مفتوح')]}
        >
          <Tap
            className="relative w-full shrink-0 flex flex-col gap-[8px] items-end pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
            on={[change('faq-item', 'الحالة=مفتوح')]}
          >
            <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-center overflow-hidden">
              <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">
                ماذا تعني حالات التسجيل؟
              </p>
              <Art name="chevron-down-2" className="relative text-icon-default" />
            </div>
          </Tap>
        </Swap>
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-brand-soft rounded-[16px] overflow-hidden">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">ما لقيت جوابك؟</p>
          <Button
            v="primary-default-full"
            className="relative w-full min-h-[48px] shrink-0"
            t={['تواصل مع الدعم']}
            a={[[set('nav/support-from', 'faq'), go('37-trainee-support-newrequest', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
