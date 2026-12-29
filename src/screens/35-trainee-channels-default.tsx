/** 35-Trainee-Channels-Default — Figma 167:2647 */
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { ListRow, SectionHeader, TopBar } from '../design-system/components';

export default function Screen35TraineeChannelsDefault() {
  return (
    <Screen name="35-trainee-channels-default" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['تواصل معنا']}
        a={[
          [
            when([eq(ref('nav/contact-from'), 'attendance-log'), [go('26-trainee-attendancelog-default', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'attendance-prev'), [go('26b-trainee-attendancelog-previousweek', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'excuse'), [go('27-trainee-absenceexcuse-default', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'assignment'), [go('30-trainee-assignment-submission', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'assignment-empty'), [go('30-trainee-assignment-empty', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'guidance'), [go('34-trainee-careerguidance-booking', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'profile-trainee'), [go('63a-trainee-profile-star', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
            when([eq(ref('nav/contact-from'), 'profile-saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[20px] pb-[20px] pr-[20px] pl-[20px] bg-theme-hero rounded-[20px] overflow-hidden">
          <div className="absolute left-[54px] w-[22px] top-[86px] h-[22px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute left-[88px] w-[18px] top-[108px] h-[18px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <div className="absolute left-[68px] w-[26px] top-[124px] h-[26px] bg-theme-accent rounded-[4px] opacity-[0.28]" />
          <p className="w-full shrink-0 relative text-right text-[20px] font-bold leading-[28px] text-text-primary">محادثة المدرب</p>
          <p className="w-full shrink-0 relative text-right text-[14px] font-normal leading-[20px] text-text-primary">
            الأسرع للأسئلة عن الدروس والمشاريع.
          </p>
          <Tap
            className="relative w-[150px] min-h-[48px] shrink-0 flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary"
            style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
            on={[set('nav/chat-from', 'contact'), go('36-trainee-chat-trainer', 'forward')]}
          >
            <Art name="message-20" className="relative text-text-on-inverse" />
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">
              بدء محادثة
            </p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['قنوات المعسكر']} />
          <ListRow
            v="chevron-6"
            className="relative w-full shrink-0"
            t={['ديسكورد', 'قناة معسكر تصميم تجربة المستخدم']}
            a={[
              [
                set('toast/title', 'ينفتح خارج التطبيق'),
                set('toast/body', 'نرجّعك هنا بعد ما تخلص.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <Tap
            className="relative w-full shrink-0 min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]"
            on={[
              set('toast/title', 'ينفتح خارج التطبيق'),
              set('toast/body', 'نرجّعك هنا بعد ما تخلص.'),
              open('00c-shared-toastoverlay', 'fade'),
            ]}
          >
            <Art name="globe-24" className="relative text-icon-default" />
            <div className="relative flex-1 min-w-0 flex flex-col items-start">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">مجتمع طويق</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                نقاشات وأسئلة المتدربين
              </p>
            </div>
            <div className="relative w-[20px] shrink-0 h-[20px]">
              <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
            </div>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['البريد']} />
          <ListRow
            v="chevron-7"
            className="relative w-full shrink-0"
            t={['بريد الأكاديمية', 'academy@tuwaiq.edu.sa']}
            a={[
              [
                set('toast/title', 'ينفتح خارج التطبيق'),
                set('toast/body', 'نرجّعك هنا بعد ما تخلص.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-7"
            className="relative w-full shrink-0"
            t={['بريد الإرشاد', 'guidance@tuwaiq.edu.sa']}
            a={[
              [
                set('toast/title', 'ينفتح خارج التطبيق'),
                set('toast/body', 'نرجّعك هنا بعد ما تخلص.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
        </div>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-action-primary rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-action-primary">
          <Art name="help-24" className="relative text-text-on-action" />
          <Tap
            className="relative flex-1 min-w-0 flex flex-col items-start"
            on={[set('nav/support-from', 'contact'), go('37-trainee-support-newrequest', 'forward')]}
          >
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-on-action">تحتاج متابعة رسمية؟</p>
            <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-on-action">
              ارفع طلب دعم برقم متابعة
            </p>
          </Tap>
          <div className="relative w-[20px] shrink-0 h-[20px]">
            <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-text-on-action" />
          </div>
        </div>
        <div className="relative w-full wide-row h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
